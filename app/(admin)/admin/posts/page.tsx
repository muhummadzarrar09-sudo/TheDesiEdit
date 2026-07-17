"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { localDB, Post } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    setPosts(localDB.getPosts());
  }, [refreshKey]);

  const handleStatusToggle = (post: Post) => {
    const newStatus = post.status === "published" ? "draft" : "published";
    localDB.updatePost(post.id, {
      status: newStatus,
      publishedAt: newStatus === "published" ? new Date().toISOString() : undefined,
    });
    setRefreshKey((k) => k + 1);
  };

  const handleDelete = (id: string) => {
    if (confirm("Permanently moderate and delete this dispatch?")) {
      localDB.deletePost(id);
      setRefreshKey((k) => k + 1);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="border-b border-[#1F1814]/10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1814]">Moderation Queue</h1>
        <p className="font-body text-sm text-[#1F1814]/70 mt-1">
          Review all location-tagged verdicts across writers. Ensure cultural accuracy and community guidelines.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="p-5 rounded-2xl bg-[#F3ECE1] border border-[#1F1814]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex flex-col gap-1.5 min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant={post.status === "published" ? "rani" : "neutral"}>
                  {post.status.toUpperCase()}
                </Badge>
                <Badge variant="marigold">📍 {post.placeTag}</Badge>
                <span className="font-ui text-xs font-semibold text-[#1F1814]">
                  @{post.author?.username || "writer"}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-[#1F1814] truncate">{post.title}</h3>
              <p className="font-body text-xs text-[#1F1814]/70 line-clamp-1">
                {post.content.replace(/###.*|\n/g, " ")}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                href={`/dashboard/${post.slug}/edit`}
                className="px-3.5 py-1.5 rounded-xl font-ui text-xs font-semibold bg-[#FBF6EE] text-[#1F1814] border border-[#1F1814]/15"
              >
                Inspect
              </Link>
              <button
                onClick={() => handleStatusToggle(post)}
                className="px-3.5 py-1.5 rounded-xl font-ui text-xs font-semibold bg-[#3E5B4B] text-white hover:bg-[#2C4136]"
              >
                {post.status === "published" ? "Unpublish" : "Approve & Publish"}
              </button>
              <button
                onClick={() => handleDelete(post.id)}
                className="px-3.5 py-1.5 rounded-xl font-ui text-xs font-semibold bg-red-600/10 text-red-600 hover:bg-red-600 hover:text-white"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
