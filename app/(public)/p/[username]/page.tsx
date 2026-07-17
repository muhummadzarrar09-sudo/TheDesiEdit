import React from "react";
import Link from "next/link";
import { localDB } from "@/lib/supabase";
import { PostCard } from "@/components/post/post-card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function AuthorProfilePage({ params }: { params: { username: string } }) {
  const username = decodeURIComponent(params.username).toLowerCase();
  const user = localDB.getUserByUsername(username) || {
    id: "custom-user",
    username,
    email: `${username}@thedesiedit.com`,
    bio: "Independent cultural reviewer and location-tagged writer on The Desi Edit platform.",
    avatarUrl: "",
    role: "writer" as const,
    createdAt: new Date().toISOString(),
  };

  const posts = localDB.getPosts({ authorUsername: username, status: "published" });

  return (
    <div className="flex flex-col gap-10">
      {/* Author Hero Card */}
      <div className="bg-[#F3ECE1] p-8 sm:p-12 rounded-3xl border border-[#1F1814]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <Avatar name={user.username} size="xl" />
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1814]">
                @{user.username}
              </h1>
              <Badge variant={user.role === "admin" ? "rani" : "mehndi"}>
                {user.role === "admin" ? "🛡️ Official Editor" : "✍️ Independent Writer"}
              </Badge>
            </div>
            <p className="font-body text-base text-[#1F1814]/80 max-w-xl leading-relaxed">
              {user.bio}
            </p>
            <span className="font-ui text-xs text-[#1F1814]/60">
              Joined {new Date(user.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })} • {posts.length} published dispatches
            </span>
          </div>
        </div>

        <Link
          href="/explore"
          className="px-6 py-3 rounded-full font-ui text-sm font-semibold bg-[#3E5B4B] text-[#FBF6EE] hover:bg-[#2C4136] transition-all shadow-sm shrink-0"
        >
          View on Map →
        </Link>
      </div>

      {/* Author Posts */}
      <div className="flex flex-col gap-6">
        <h2 className="font-display text-2xl font-bold text-[#1F1814] border-b border-[#1F1814]/10 pb-4">
          Published Dispatches by @{user.username}
        </h2>

        {posts.length === 0 ? (
          <div className="p-16 text-center bg-[#F3ECE1] rounded-2xl border border-[#1F1814]/15 flex flex-col items-center gap-4">
            <span className="text-4xl">📭</span>
            <h3 className="font-display text-xl font-bold text-[#1F1814]">No published dispatches yet.</h3>
            <p className="font-body text-sm text-[#1F1814]/70">
              When @{user.username} publishes verified location reviews, they will appear right here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
