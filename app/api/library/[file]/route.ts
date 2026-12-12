import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) { const { file } = await params; if (!/^[a-f0-9-]+\.(jpg|png|webp)$/.test(file)) return new NextResponse(null, { status: 404 }); try { const bytes = await fs.readFile(path.join(process.cwd(), "data", "library", file)); return new NextResponse(bytes, { headers: { "Content-Type": file.endsWith("png") ? "image/png" : file.endsWith("webp") ? "image/webp" : "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable" } }); } catch { return new NextResponse(null, { status: 404 }); } }
