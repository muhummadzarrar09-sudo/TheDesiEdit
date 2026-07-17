import { NextRequest, NextResponse } from "next/server";
import { localDB } from "@/lib/supabase";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const post = localDB.getPostBySlug(params.id);
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true, post });
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const updated = localDB.updatePost(params.id, body);
    if (!updated) {
      return NextResponse.json({ error: "Post not found or could not be updated" }, { status: 404 });
    }
    return NextResponse.json({ success: true, post: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const deleted = localDB.deletePost(params.id);
  if (!deleted) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true, message: "Post deleted successfully" });
}
