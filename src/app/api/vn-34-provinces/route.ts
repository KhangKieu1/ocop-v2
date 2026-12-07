import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

let cachedGeoJson: string | null = null;

export async function GET() {
  try {
    if (!cachedGeoJson) {
      const filePath = path.resolve(process.cwd(), "vn-34-provinces.json");
      cachedGeoJson = await readFile(filePath, "utf-8");
    }

    return new NextResponse(cachedGeoJson, {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Không thể đọc dữ liệu bản đồ vn-34-provinces.json",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}
