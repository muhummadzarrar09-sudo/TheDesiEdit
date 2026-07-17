import React from "react";
import Link from "next/link";
import { Post } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";

interface PostHeaderProps {
  post: Post;
}

export const PostHeader: React.FC<PostHeaderProps> = ({ post }) => {
  const placeSlug = post.place?.slug || post.placeTag.toLowerCase();

  return (
    <div className="flex flex-col gap-6 border-b border-[#1F1814]/15 pb-8">
      <div className="flex items-center gap-3 flex-wrap">
        <Link href={`/places/${placeSlug}`}>
          <Badge variant="rani" className="hover:bg-[#C2255C]/20 transition-colors">
            📍 {post.placeTag}
          </Badge>
        </Link>
        <Badge variant="neutral">Verified Review</Badge>
      </div>

      <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1F1814] leading-tight sm:leading-tight">
        {post.title}
      </h1>

      <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
        <Link
          href={`/p/${post.author?.username || "thedesk"}`}
          className="flex items-center gap-3.5 group hover:opacity-80 transition-opacity"
        >
          <Avatar name={post.author?.username || "Desk"} size="md" />
          <div className="flex flex-col">
            <span className="font-ui font-semibold text-sm text-[#1F1814] group-hover:text-[#C2255C] transition-colors">
              @{post.author?.username || "thedesk"}
            </span>
            <span className="font-body text-xs text-[#1F1814]/70">
              {post.author?.bio || "Curator & Writer at The Desi Edit."}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-4 text-xs font-ui text-[#1F1814]/70">
          <span>
            {post.publishedAt
              ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "Draft"}
          </span>
          <span>•</span>
          <span>{Math.max(1, Math.ceil(post.content.length / 500))} min read</span>
        </div>
      </div>

      {post.coverImage && (
        <div
          className="w-full h-72 sm:h-96 rounded-2xl bg-cover bg-center mt-4 border border-[#1F1814]/15 shadow-md overflow-hidden"
          style={{ backgroundImage: `url(${post.coverImage})` }}
        />
      )}
    </div>
  );
};
