// File: src/app/api/visitors/route.js
// Next.js 13+ App Router API Route

import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

// In-memory storage (untuk development)
// Untuk production, ganti dengan database (MongoDB, Supabase, dll)
let visitorsStore = [];

// GET - Ambil semua visitors (admin only)
export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Tidak terautentikasi" },
        { status: 401 }
      );
    }

    if (!user.isAdmin) {
      return NextResponse.json(
        { success: false, error: "Akses khusus admin" },
        { status: 403 }
      );
    }

    const sortedVisitors = [...visitorsStore].sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    return NextResponse.json({
      success: true,
      data: sortedVisitors,
      count: sortedVisitors.length,
    });
  } catch (error) {
    console.error("❌ GET Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// POST - Tambah atau update visitor
export async function POST(request) {
  try {
    const visitorData = await request.json();

    if (!visitorData.sessionId) {
      return NextResponse.json(
        { success: false, error: "Session ID is required" },
        { status: 400 }
      );
    }

    const sanitizedVisitor = {
      sessionId: visitorData.sessionId,
      country: typeof visitorData.country === "string" ? visitorData.country : null,
      countryCode:
        typeof visitorData.countryCode === "string"
          ? visitorData.countryCode
          : null,
      city: typeof visitorData.city === "string" ? visitorData.city : null,
      region: typeof visitorData.region === "string" ? visitorData.region : null,
      provider:
        typeof visitorData.provider === "string" ? visitorData.provider : "unknown",
      page: typeof visitorData.page === "string" ? visitorData.page : "/",
      isActive: visitorData.isActive !== false,
      timestamp: visitorData.timestamp || new Date().toISOString(),
      lastSeen: visitorData.lastSeen || new Date().toISOString(),
    };

    const existingIndex = visitorsStore.findIndex(
      (v) => v.sessionId === sanitizedVisitor.sessionId
    );

    if (existingIndex !== -1) {
      visitorsStore[existingIndex] = {
        ...visitorsStore[existingIndex],
        ...sanitizedVisitor,
        timestamp: visitorsStore[existingIndex].timestamp,
        lastSeen: new Date().toISOString(),
      };
      console.log("✅ Visitor updated:", sanitizedVisitor.sessionId);
    } else {
      visitorsStore.unshift({
        ...sanitizedVisitor,
        timestamp: sanitizedVisitor.timestamp,
        lastSeen: new Date().toISOString(),
      });
      console.log("✅ New visitor added:", sanitizedVisitor.sessionId);
    }

    if (visitorsStore.length > 100) {
      visitorsStore = visitorsStore.slice(0, 100);
    }

    return NextResponse.json({
      success: true,
      message: existingIndex !== -1 ? "Visitor updated" : "Visitor added",
      data: {
        sessionId: sanitizedVisitor.sessionId,
        lastSeen: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("❌ POST Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// DELETE - Hapus semua visitors (admin only)
export async function DELETE() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Tidak terautentikasi" },
        { status: 401 }
      );
    }

    if (!user.isAdmin) {
      return NextResponse.json(
        { success: false, error: "Akses khusus admin" },
        { status: 403 }
      );
    }

    const count = visitorsStore.length;
    visitorsStore = [];

    console.log("🗑️ All visitors cleared");

    return NextResponse.json({
      success: true,
      message: `Cleared ${count} visitors`,
    });
  } catch (error) {
    console.error("❌ DELETE Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// Auto cleanup inactive visitors setiap 1 jam
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const oneHourAgo = Date.now() - 60 * 60 * 1000;
    const beforeCount = visitorsStore.length;

    visitorsStore = visitorsStore.filter((v) => {
      const lastSeenTime = new Date(v.lastSeen || v.timestamp).getTime();
      return lastSeenTime > oneHourAgo;
    });

    const removedCount = beforeCount - visitorsStore.length;
    if (removedCount > 0) {
      console.log(`🧹 Auto cleanup: Removed ${removedCount} inactive visitors`);
    }
  }, 60 * 60 * 1000); // Every 1 hour
}
