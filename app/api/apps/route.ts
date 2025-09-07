import { NextRequest, NextResponse } from "next/server";
import { getApps, createApp } from "@/lib/mongodb/handleApps";

export async function GET() {
  try {
    const apps = await getApps();
    return NextResponse.json({ success: true, apps });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: (error as Error).message,
    });
  }
}

export async function POST(req: NextRequest) {
  const { name, description } = await req.json();

  try {
    const result = await createApp({ name, description });
    return NextResponse.json({ success: true, result });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: (error as Error).message,
    });
  }
}