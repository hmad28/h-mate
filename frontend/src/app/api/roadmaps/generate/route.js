import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getCurrentUser } from "@/lib/auth";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function generateRoadmapText(prompt) {
  if (process.env.NINE_ROUTER_API_KEY && process.env.NINE_ROUTER_BASE_URL) {
    const endpoint = `${process.env.NINE_ROUTER_BASE_URL.replace(/\/$/, "")}/chat/completions`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.NINE_ROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.NINE_ROUTER_MODEL || "gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content:
              "You generate practical career roadmaps. Return only valid JSON.",
          },
          { role: "user", content: prompt },
        ],
        temperature: 0.7,
        max_tokens: 4096,
        response_format: { type: "json_object" },
      }),
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        payload?.error?.message || payload?.message || "9router request failed"
      );
    }

    return payload?.choices?.[0]?.message?.content || "";
  }

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  return message.content[0].text;
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Tidak terautentikasi" },
        { status: 401 }
      );
    }

    const { targetRole, currentStatus, hasGoal } = await request.json();

    const prompt = `Generate roadmap karir untuk: ${targetRole}
Status saat ini: ${currentStatus}
Punya goal: ${hasGoal}

Buat roadmap dalam format JSON dengan struktur:
{
  "title": "Roadmap ke ${targetRole}",
  "overview": "Deskripsi singkat",
  "estimatedTime": "Waktu total (e.g., '12-18 bulan')",
  "phases": [
    {
      "phase": "Nama fase",
      "duration": "Durasi fase",
      "description": "Deskripsi fase",
      "skills": ["skill1", "skill2"],
      "learningResources": [
        {"name": "Resource name", "type": "Course/Book/Video"}
      ],
      "milestones": ["milestone1", "milestone2"]
    }
  ],
  "careerTips": ["tip1", "tip2"]
}

Buat minimal 4-6 fase yang realistis untuk mencapai karir ${targetRole}.`;

    const roadmapData = JSON.parse(await generateRoadmapText(prompt));

    return NextResponse.json({
      success: true,
      data: roadmapData,
    });
  } catch (error) {
    console.error("❌ Generate roadmap error:", error);
    return NextResponse.json(
      { error: "Gagal generate roadmap" },
      { status: 500 }
    );
  }
}
