import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { localDB } from "@/lib/supabase";
import { PostHeader } from "@/components/post/post-header";
import { PostBody } from "@/components/post/post-body";
import { PostMeta } from "@/components/post/post-meta";
import { PostCard } from "@/components/post/post-card";

export default function SinglePostPage({ params }: { params: { username: string; slug: string } }) {
  const post = localDB.getPostBySlug(params.slug);

  if (!post) {
    return notFound();
  }

  // Related posts tagged to the same location
  const relatedPosts = localDB
    .getPosts({ status: "published" })
    .filter((p) => p.id !== post.id && (p.placeTag === post.placeTag || p.authorId === post.authorId))
    .slice(0, 3);

  return (
    <article className="max-w-4xl mx-auto flex flex-col gap-8">
      <PostHeader post={post} />
      <PostBody content={post.content} />
      <PostMeta postTitle={post.title} placeTag={post.placeTag} />

      {/* Related Location Dispatches */}
      {relatedPosts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#1F1814]/15 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-2xl font-bold text-[#1F1814]">
              More Verdicts from {post.placeTag} &amp; Beyond
            </h3>
            <Link href="/explore" className="font-ui text-xs font-semibold text-[#C2255C] hover:underline">
              Browse all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rel) => (
              <PostCard key={rel.id} post={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
