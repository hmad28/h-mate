"use client";

import { useCallback, useEffect } from "react";

export default function VisitorTracker() {
  const getSessionId = useCallback(() => {
    if (typeof window === "undefined") return null;

    let sessionId = sessionStorage.getItem("visitorSessionId");

    if (!sessionId) {
      sessionId =
        "session_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
      sessionStorage.setItem("visitorSessionId", sessionId);
    }

    return sessionId;
  }, []);

  const saveVisitor = useCallback(async (visitor) => {
    try {
      const response = await fetch("/api/visitors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(visitor),
      });

      const result = await response.json();

      if (!result.success) {
        console.error("Failed to save visitor:", result.error);
      }
    } catch (error) {
      console.error("Error saving visitor:", error);
    }
  }, []);

  const updateHeartbeat = useCallback(async () => {
    try {
      const sessionId = getSessionId();
      if (!sessionId) return;

      await saveVisitor({
        sessionId,
        page: window.location.pathname,
        lastSeen: new Date().toISOString(),
        isActive: true,
      });

    } catch (error) {
      console.error("Heartbeat error:", error.message);
    }
  }, [getSessionId, saveVisitor]);

  const trackVisitor = useCallback(async () => {
    if (typeof window === "undefined") return;

    const sessionId = getSessionId();
    if (!sessionId) return;

    const providers = [
      {
        name: "ipapi.co",
        url: "https://ipapi.co/json/",
        parse: (data) => {
          if (data.error) return null;
          return {
            country: data.country_name,
            countryCode: data.country_code,
            city: data.city,
            region: data.region,
          };
        },
      },
    ];

    for (const provider of providers) {
      try {
        const response = await fetch(provider.url);
        const rawData = await response.json();
        const parsed = provider.parse(rawData);

        if (parsed) {
          await saveVisitor({
            sessionId,
            country: parsed.country,
            countryCode: parsed.countryCode,
            city: parsed.city,
            region: parsed.region,
            timestamp: new Date().toISOString(),
            lastSeen: new Date().toISOString(),
            isActive: true,
            provider: provider.name + " (coarse)",
            page: window.location.pathname,
          });
          return;
        }
      } catch (error) {
        console.error("Provider error:", provider.name, error);
      }
    }

    await saveVisitor({
      sessionId,
      timestamp: new Date().toISOString(),
      lastSeen: new Date().toISOString(),
      isActive: true,
      provider: "session-only",
      page: window.location.pathname,
    });
  }, [getSessionId, saveVisitor]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    trackVisitor();

    const heartbeatInterval = setInterval(() => {
      updateHeartbeat();
    }, 30000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        updateHeartbeat();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearInterval(heartbeatInterval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [trackVisitor, updateHeartbeat]);

  return null;
}
