import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // In live Cloudflare/Supabase deployment, upload to Supabase Storage bucket or Cloudflare R2
    // For out-of-the-box local operation, return clean static cover or data URI
    const fallbacks = [
      "/images/review-chai-khana.jpg",
      "/images/hero-fabric.jpg",
      "/images/hero-wedding.jpg",
      "/images/og-cover.jpg",
    ];
    const randomUrl = fallbacks[Math.floor(Math.random() * fallbacks.length)];

    return NextResponse.json({
      success: true,
      url: randomUrl,
      filename: file.name,
      size: file.size,
      type: file.type,
    });
  } catch (err) {
    return NextResponse.json({ error: "Upload processing failed" }, { status: 500 });
  }
}
