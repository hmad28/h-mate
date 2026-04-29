import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";

export default function VisitorMapWidget() {
  const [visitors, setVisitors] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    countries: 0,
    today: 0,
    online: 0,
  });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadVisitors = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/visitors");
      const result = await response.json();

      if (response.status === 401 || response.status === 403) {
        setVisitors([]);
        calculateStats([]);
        return;
      }

      if (result.success && result.data) {
        setVisitors(result.data);
        calculateStats(result.data);
      } else {
        setVisitors([]);
        calculateStats([]);
      }
    } catch (error) {
      console.error("Error loading visitors:", error);
      setVisitors([]);
      calculateStats([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    loadVisitors();

    const interval = setInterval(() => {
      loadVisitors();
    }, 5000);

    return () => {
      clearInterval(interval);
    };
  }, [loadVisitors]);

  const calculateStats = (data) => {
    const countries = new Set(data.map((v) => v.country)).size;
    const today = new Date().toDateString();
    const todayCount = data.filter(
      (v) => new Date(v.timestamp).toDateString() === today
    ).length;
    const twoMinAgo = Date.now() - 2 * 60 * 1000;
    const online = data.filter(
      (v) => new Date(v.lastSeen || v.timestamp).getTime() > twoMinAgo
    ).length;

    setStats({
      total: data.length,
      countries,
      today: todayCount,
      online,
    });
  };

  const getFlag = (countryCode) => {
    if (!countryCode || countryCode.length !== 2) return "🌍";
    const codePoints = countryCode
      .toUpperCase()
      .split("")
      .map((char) => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  };

  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return seconds + "s ago";
    if (seconds < 3600) return Math.floor(seconds / 60) + "m ago";
    if (seconds < 86400) return Math.floor(seconds / 3600) + "h ago";
    return Math.floor(seconds / 86400) + "d ago";
  };

  const isActive = (visitor) => {
    const twoMinAgo = Date.now() - 2 * 60 * 1000;
    return (
      new Date(visitor.lastSeen || visitor.timestamp).getTime() > twoMinAgo
    );
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadVisitors();
    toast.success("Data refreshed!");
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const handleClear = async () => {
    if (!window.confirm("Are you sure you want to clear all visitor data?"))
      return;

    try {
      const response = await fetch("/api/visitors", {
        method: "DELETE",
      });

      const result = await response.json();

      if (result.success) {
        setVisitors([]);
        setStats({ total: 0, countries: 0, today: 0, online: 0 });
        toast.success("All data cleared!");
      } else {
        toast.error("Error clearing data");
      }
    } catch (error) {
      console.error("Error clearing data:", error);
      toast.error("Error clearing data");
    }
  };

  const handleCleanup = async () => {
    try {
      const response = await fetch("/api/visitors");
      const result = await response.json();

      if (!result.success || !result.data || result.data.length === 0) {
        toast.error("No data to cleanup");
        return;
      }

      const allVisitors = result.data;
      const beforeCount = allVisitors.length;

      const oneHourAgo = Date.now() - 60 * 60 * 1000;
      const activeVisitors = allVisitors.filter((v) => {
        const lastSeenTime = new Date(v.lastSeen || v.timestamp).getTime();
        return lastSeenTime > oneHourAgo;
      });

      // Clear and re-add only active visitors
      await fetch("/api/visitors", { method: "DELETE" });

      for (const visitor of activeVisitors) {
        await fetch("/api/visitors", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(visitor),
        });
      }

      const removedCount = beforeCount - activeVisitors.length;
      toast.success(`Removed ${removedCount} inactive visitors`);

      loadVisitors();
    } catch (error) {
      console.error("Error cleaning up:", error);
      toast.error("Error cleaning up data");
    }
  };

  return (
    <div className="relative">
      <div className="bg-gradient-to-br from-cyan-50 to-blue-100 backdrop-blur-xl border-cyan-300 border rounded-3xl overflow-hidden shadow-2xl transition-colors duration-500">
        <div className="p-6 border-slate-200 border-b transition-colors duration-300">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 transition-colors duration-300">
                  Visitor Analytics
                  <span className="text-xs bg-green-100 border-green-400 border text-green-700 px-2 py-1 rounded-full transition-colors duration-300">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse mr-1"></span>
                    Live
                  </span>
                </h2>
                <p className="text-sm text-slate-600 transition-colors duration-300">
                  Real-time tracking • Auto-refresh every 5s • API powered
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="p-2 bg-blue-100 border-blue-400 border text-blue-700 rounded-lg hover:bg-blue-200 transition-colors duration-300 disabled:opacity-50"
                title="Refresh data"
              >
                <svg
                  className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </button>
              <button
                onClick={handleCleanup}
                className="p-2 bg-yellow-100 border-yellow-400 border text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors duration-300"
                title="Remove inactive visitors (>1 hour)"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                  ></path>
                </svg>
              </button>
              <button
                onClick={handleClear}
                className="p-2 bg-red-100 border-red-400 border text-red-700 rounded-lg hover:bg-red-200 transition-colors duration-300"
                title="Clear all data"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white/50 transition-colors duration-300">
          <div className="text-center p-4 bg-white rounded-xl border-slate-200 border transition-colors duration-300">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {stats.total}
            </div>
            <div className="text-xs text-slate-600 mt-1 transition-colors duration-300">
              Total Visitors
            </div>
          </div>
          <div className="text-center p-4 bg-white rounded-xl border-slate-200 border transition-colors duration-300">
            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {stats.countries}
            </div>
            <div className="text-xs text-slate-600 mt-1 transition-colors duration-300">
              Countries
            </div>
          </div>
          <div className="text-center p-4 bg-white rounded-xl border-slate-200 border transition-colors duration-300">
            <div className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              {stats.today}
            </div>
            <div className="text-xs text-slate-600 mt-1 transition-colors duration-300">
              Today
            </div>
          </div>
          <div className="text-center p-4 bg-white rounded-xl border-slate-200 border transition-colors duration-300">
            <div className="text-3xl font-bold text-green-400 flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              {stats.online}
            </div>
            <div className="text-xs text-slate-600 mt-1 transition-colors duration-300">
              Online Now
            </div>
          </div>
        </div>

        <div className="p-6 bg-white/70 max-h-[600px] overflow-y-auto transition-colors duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 transition-colors duration-300">
              Recent Visitors
            </h3>
            <span className="text-xs text-slate-600 transition-colors duration-300">
              {visitors.length > 0
                ? `Showing ${Math.min(visitors.length, 50)} of ${
                    visitors.length
                  }`
                : "No data"}
            </span>
          </div>

          {isLoading ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 border-cyan-400 border-t-cyan-600 border-4 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-600 transition-colors duration-300">
                Loading visitors...
              </p>
            </div>
          ) : visitors.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors duration-300">
                <svg
                  className="w-8 h-8 text-slate-400 transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <p className="text-slate-600 mb-2 transition-colors duration-300">
                No visitors tracked yet
              </p>
              <p className="text-sm text-slate-500 transition-colors duration-300">
                Visitors will appear here automatically
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {visitors.slice(0, 50).map((visitor, idx) => {
                const active = isActive(visitor);
                return (
                  <div
                    key={visitor.sessionId || idx}
                    className="bg-white border-slate-200 border rounded-xl p-4 flex items-center gap-4 hover:border-cyan-400 hover:translate-x-1 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center text-2xl flex-shrink-0 transition-colors duration-300">
                      {getFlag(visitor.countryCode)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-slate-900 flex items-center gap-2 mb-1 transition-colors duration-300">
                        {active && (
                          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        )}
                        <span className="truncate">
                          {visitor.city || "Unknown"}, {visitor.country}
                        </span>
                      </div>
                      <div className="text-sm text-slate-600 truncate transition-colors duration-300">
                        {timeAgo(visitor.lastSeen || visitor.timestamp)}
                      </div>
                      <div className="text-xs text-slate-600 mt-1 transition-colors duration-300">
                        {visitor.provider} •{" "}
                        {active ? (
                          <span className="text-green-400 font-medium">
                            ● Online
                          </span>
                        ) : (
                          <span className="text-slate-500">
                            ○ Offline
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="px-6 py-3 bg-white/50 border-slate-200 border-t transition-colors duration-300">
          <div className="flex items-center justify-between text-xs text-slate-600 transition-colors duration-300">
            <span>Last refresh: {new Date().toLocaleTimeString()}</span>
            <span>Storage: API (in-memory)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
