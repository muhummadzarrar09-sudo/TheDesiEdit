import React from "react";
import Link from "next/link";
import { Post } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";

interface PostCardProps {
  post: Post;
  featured?: boolean;
}

export const PostCard: React.FC<PostCardProps> = ({ post, featured = false }) => {
  const authorName = post.author?.username || "thedesk";
  const placeSlug = post.place?.slug || post.placeTag.toLowerCase();

  return (
    <Link
      href={`/p/${authorName}/${post.slug}`}
      className={`group block bg-[#FBF6EE] border border-[#1F1814]/15 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#C2255C]/40 transition-all duration-300 ${
        featured ? "md:col-span-2 grid grid-cols-1 md:grid-cols-2" : "flex flex-col"
      }`}
    >
      <div
        className={`bg-cover bg-center relative shrink-0 ${
          featured ? "min-h-[260px] md:min-h-full" : "h-52"
        }`}
        style={{ backgroundImage: `url(${post.coverImage || "/images/review-chai-khana.jpg"})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#1F1814]/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <Badge variant="marigold">📍 {post.placeTag}</Badge>
        </div>
      </div>

      <div className="p-6 flex flex-col justify-between flex-1 gap-4 bg-[#F3ECE1]/60">
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-xl md:text-2xl font-bold text-[#1F1814] group-hover:text-[#C2255C] transition-colors leading-snug">
            {post.title}
          </h3>
          <p className="font-body text-sm text-[#1F1814]/70 line-clamp-3 leading-relaxed">
            {post.content.replace(/###.*|\n/g, " ")}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#1F1814]/10 mt-auto">
          <div className="flex items-center gap-2.5">
            <Avatar name={post.author?.username || "Desk"} size="sm" />
            <div className="flex flex-col">
              <span className="font-ui font-semibold text-xs text-[#1F1814]">
                @{post.author?.username || "thedesk"}
              </span>
              <span className="font-ui text-[11px] text-[#1F1814]/60">
                {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "Just now"}
              </span>
            </div>
          </div>
          <span className="font-ui text-xs font-semibold text-[#C2255C] group-hover:translate-x-1 transition-transform">
            Read verdict →
          </span>
        </div>
      </div>
    </Link>
  );
};
