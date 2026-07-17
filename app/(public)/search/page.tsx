"use client";

import React, { useState } from "react";
import Link from "next/link";
import { localDB } from "@/lib/supabase";
import { PostCard } from "@/components/post/post-card";
import { Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const allPosts = localDB.getPosts({ status: "published" });
  const allUsers = localDB.getUsers();

  const q = query.trim().toLowerCase();
  const matchingPosts = q
    ? allPosts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q) ||
          p.placeTag.toLowerCase().includes(q) ||
          p.author?.username.toLowerCase().includes(q)
      )
    : allPosts;

  const matchingUsers = q
    ? allUsers.filter(
        (u) =>
          u.username.toLowerCase().includes(q) ||
          u.bio.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
      )
    : allUsers;

  return (
    <div className="flex flex-col gap-10">
      {/* Search Header */}
      <div className="bg-[#F3ECE1] p-8 rounded-3xl border border-[#1F1814]/15 flex flex-col gap-6">
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1F1814]">
          Search Dispatches &amp; Writers
        </h1>
        <div className="max-w-2xl">
          <Input
            type="search"
            placeholder="Search by title, location (e.g. Islamabad), or @username..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-[#FBF6EE] py-4 text-base shadow-sm"
          />
        </div>
        {q && (
          <p className="font-ui text-xs text-[#1F1814]/70">
            Found {matchingPosts.length} post(s) and {matchingUsers.length} writer(s) matching &ldquo;{query}&rdquo;
          </p>
        )}
      </div>

      {/* Matching Writers */}
      <div className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-bold text-[#1F1814]">Writers &amp; Curators</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {matchingUsers.map((u) => (
            <Link
              key={u.id}
              href={`/p/${u.username}`}
              className="p-4 rounded-2xl bg-[#FBF6EE] border border-[#1F1814]/15 hover:border-[#C2255C] hover:shadow-md transition-all flex items-center gap-4 group"
            >
              <Avatar name={u.username} size="md" />
              <div className="flex flex-col overflow-hidden">
                <span className="font-ui font-semibold text-sm text-[#1F1814] group-hover:text-[#C2255C] transition-colors truncate">
                  @{u.username}
                </span>
                <span className="font-body text-xs text-[#1F1814]/70 line-clamp-1">
                  {u.bio}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Matching Posts Grid */}
      <div className="flex flex-col gap-6">
        <h2 className="font-display text-xl font-bold text-[#1F1814]">Published Verdicts</h2>
        {matchingPosts.length === 0 ? (
          <div className="p-12 text-center bg-[#F3ECE1] rounded-2xl border border-[#1F1814]/15 flex flex-col items-center gap-3">
            <span className="text-4xl">🔍</span>
            <h3 className="font-display text-xl font-bold text-[#1F1814]">No results found for &ldquo;{query}&rdquo;</h3>
            <p className="font-body text-sm text-[#1F1814]/70">Try checking for typos or searching a different city name.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {matchingPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
