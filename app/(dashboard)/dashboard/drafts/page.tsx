"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { localDB, Post, User } from "@/lib/supabase";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";

export default function DraftsPage() {
  const [user, setUser] = useState<User | null>(null);
  const [drafts, setDrafts] = useState<Post[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    getCurrentUser().then((u) => {
      setUser(u);
      const myDrafts = localDB
        .getPosts({ status: "draft" })
        .filter((p) => p.authorId === (u ? u.id : "22222222-2222-2222-2222-222222222202"));
      setDrafts(myDrafts);
    });
  }, [refreshKey]);

  const handleDelete = (id: string) => {
    if (confirm("Delete this draft permanently?")) {
      localDB.deletePost(id);
      setRefreshKey((k) => k + 1);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1F1814]/10 pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1814]">Unpublished Drafts</h1>
          <p className="font-body text-sm text-[#1F1814]/70 mt-1">
            Work in progress reviews that have not been pushed to the public discovery map.
          </p>
        </div>
        <Link
          href="/dashboard/new"
          className="px-6 py-3 rounded-full font-ui text-sm font-semibold bg-[#C2255C] text-[#FBF6EE] hover:bg-[#9B1B4A] transition-all shadow-md shrink-0"
        >
          + Write New Draft
        </Link>
      </div>

      {drafts.length === 0 ? (
        <div className="p-16 text-center bg-[#F3ECE1] rounded-2xl border border-[#1F1814]/15 flex flex-col items-center gap-4">
          <span className="text-4xl">📁</span>
          <h3 className="font-display text-xl font-bold text-[#1F1814]">You have no saved drafts right now.</h3>
          <p className="font-body text-sm text-[#1F1814]/70 max-w-md">
            When you save a post as a draft while editing, it will show up here.
          </p>
          <Link
            href="/dashboard/new"
            className="px-6 py-2.5 rounded-full font-ui text-xs font-semibold bg-[#C2255C] text-[#FBF6EE] hover:bg-[#9B1B4A]"
          >
            + Create New Post
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {drafts.map((post) => (
            <div
              key={post.id}
              className="p-5 rounded-2xl bg-[#F3ECE1] border border-[#1F1814]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex flex-col gap-1 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Badge variant="neutral">DRAFT</Badge>
                  <Badge variant="marigold">📍 {post.placeTag}</Badge>
                </div>
                <h3 className="font-display font-bold text-lg text-[#1F1814] truncate">{post.title}</h3>
              </div>
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <Link
                  href={`/dashboard/${post.slug}/edit`}
                  className="px-4 py-2 rounded-xl font-ui text-xs font-semibold bg-[#3E5B4B] text-white hover:bg-[#2C4136]"
                >
                  ✏️ Resume Editing
                </Link>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="px-3.5 py-2 rounded-xl font-ui text-xs font-semibold bg-red-600/10 text-red-600 hover:bg-red-600 hover:text-white"
                >
                  🗑️ Discard
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
