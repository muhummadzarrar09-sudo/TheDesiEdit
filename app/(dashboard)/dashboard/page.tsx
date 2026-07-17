"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { localDB, Post, User } from "@/lib/supabase";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DashboardIndexPage() {
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    getCurrentUser().then((u) => {
      setUser(u);
      if (u) {
        const myPosts = localDB.getPosts().filter((p) => p.authorId === u.id || u.role === "admin");
        setPosts(myPosts);
      } else {
        setPosts(localDB.getPosts());
      }
    });
  }, [refreshKey]);

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this dispatch?")) {
      localDB.deletePost(id);
      setRefreshKey((k) => k + 1);
    }
  };

  const publishedPosts = posts.filter((p) => p.status === "published");
  const draftPosts = posts.filter((p) => p.status === "draft");

  return (
    <div className="flex flex-col gap-8">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1F1814]/10 pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1814]">
            Assalamu alaikum, <span className="text-[#C2255C] italic">{user?.username || "Writer"}.</span>
          </h1>
          <p className="font-body text-sm text-[#1F1814]/70 mt-1">
            Welcome to your desk. Manage your location-tagged dispatches and check community verdicts.
          </p>
        </div>
        <Link
          href="/dashboard/new"
          className="px-6 py-3 rounded-full font-ui text-sm font-semibold bg-[#C2255C] text-[#FBF6EE] hover:bg-[#9B1B4A] transition-all shadow-md shrink-0 inline-flex items-center justify-center gap-2"
        >
          <span>✍️ Write New Post</span>
        </Link>
      </div>

      {/* Quick Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#F3ECE1] border border-[#1F1814]/10 flex flex-col gap-1">
          <span className="font-display text-2xl font-bold text-[#1F1814]">{publishedPosts.length}</span>
          <span className="font-ui text-xs text-[#1F1814]/70 uppercase tracking-wider">Published Posts</span>
        </div>
        <div className="p-5 rounded-2xl bg-[#F3ECE1] border border-[#1F1814]/10 flex flex-col gap-1">
          <span className="font-display text-2xl font-bold text-[#1F1814]">{draftPosts.length}</span>
          <span className="font-ui text-xs text-[#1F1814]/70 uppercase tracking-wider">Saved Drafts</span>
        </div>
        <div className="p-5 rounded-2xl bg-[#F3ECE1] border border-[#1F1814]/10 flex flex-col gap-1">
          <span className="font-display text-2xl font-bold text-[#C2255C]">3</span>
          <span className="font-ui text-xs text-[#1F1814]/70 uppercase tracking-wider">Places Tagged</span>
        </div>
        <div className="p-5 rounded-2xl bg-[#F3ECE1] border border-[#1F1814]/10 flex flex-col gap-1">
          <span className="font-display text-2xl font-bold text-[#3E5B4B]">100%</span>
          <span className="font-ui text-xs text-[#1F1814]/70 uppercase tracking-wider">Desk Honesty</span>
        </div>
      </div>

      {/* Posts Table / List */}
      <div className="flex flex-col gap-4">
        <h2 className="font-display text-2xl font-bold text-[#1F1814]">My Dispatches &amp; Reviews</h2>
        {posts.length === 0 ? (
          <div className="p-16 text-center bg-[#F3ECE1] rounded-2xl border border-[#1F1814]/15 flex flex-col items-center gap-4">
            <span className="text-4xl">📝</span>
            <h3 className="font-display text-xl font-bold text-[#1F1814]">No dispatches written yet.</h3>
            <p className="font-body text-sm text-[#1F1814]/70 max-w-md">
              Start writing your first location-tagged review right now.
            </p>
            <Link
              href="/dashboard/new"
              className="px-6 py-2.5 rounded-full font-ui text-xs font-semibold bg-[#C2255C] text-[#FBF6EE] hover:bg-[#9B1B4A]"
            >
              + Create First Post
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {posts.map((post) => (
              <div
                key={post.id}
                className="p-5 rounded-2xl bg-[#F3ECE1] border border-[#1F1814]/10 hover:border-[#C2255C]/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <Badge variant={post.status === "published" ? "rani" : "neutral"}>
                      {post.status.toUpperCase()}
                    </Badge>
                    <Badge variant="marigold">📍 {post.placeTag}</Badge>
                    <span className="font-ui text-xs text-[#1F1814]/60">
                      {post.publishedAt
                        ? new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                        : "Unpublished"}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#1F1814] truncate">
                    {post.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  {post.status === "published" && (
                    <Link
                      href={`/p/${user?.username || "thedesk"}/${post.slug}`}
                      className="px-3.5 py-1.5 rounded-xl font-ui text-xs font-semibold bg-[#FBF6EE] text-[#1F1814] border border-[#1F1814]/15 hover:bg-[#1F1814]/5"
                    >
                      👁️ View Public
                    </Link>
                  )}
                  <Link
                    href={`/dashboard/${post.slug}/edit`}
                    className="px-3.5 py-1.5 rounded-xl font-ui text-xs font-semibold bg-[#3E5B4B] text-white hover:bg-[#2C4136]"
                  >
                    ✏️ Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="px-3.5 py-1.5 rounded-xl font-ui text-xs font-semibold bg-red-600/10 text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
