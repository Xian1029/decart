import { createDecartClient } from "@decartai/sdk";
import { NextResponse } from "next/server";
import { readSettings } from "../../../lib/settings";

export const runtime = "nodejs";

export async function POST() {
  const apiKey = (await readSettings()).apiKey || process.env.DECART_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "服务端尚未配置 DECART_API_KEY。" }, { status: 503 });
  }

  try {
    const client = createDecartClient({ apiKey });
    const token = await client.tokens.create();
    return NextResponse.json(token, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Unable to create Decart client token", error);
    return NextResponse.json({ error: "暂时无法创建试衣会话，请稍后重试。" }, { status: 502 });
  }
}
