import { NextRequest, NextResponse } from "next/server";
import { localDB } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const placeSlug = searchParams.get("place") || undefined;
  const status = searchParams.get("status") || undefined;
  const authorUsername = searchParams.get("author") || undefined;
  const query = searchParams.get("q") || undefined;

  const posts = localDB.getPosts({ placeSlug, status, authorUsername, query });
  return NextResponse.json({ success: true, count: posts.length, posts });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, slug, content, placeTag, placeId, coverImage, authorId, status } = body;

    if (!title || !content || !placeTag) {
      return NextResponse.json({ error: "Missing required fields (title, content, placeTag)" }, { status: 400 });
    }

    const created = localDB.createPost({
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      content,
      placeTag,
      placeId: placeId || "11111111-1111-1111-1111-111111111101",
      coverImage: coverImage || "/images/review-chai-khana.jpg",
      authorId: authorId || "22222222-2222-2222-2222-222222222202",
      status: status || "draft",
      publishedAt: status === "published" ? new Date().toISOString() : undefined,
    });

    return NextResponse.json({ success: true, post: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}
