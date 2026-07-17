import React from "react";
import Link from "next/link";
import { localDB } from "@/lib/supabase";
import { PostCard } from "@/components/post/post-card";
import { Badge } from "@/components/ui/badge";

export default function PlaceDetailPage({ params }: { params: { place: string } }) {
  const placeSlug = params.place.toLowerCase();
  const place = localDB.getPlaceBySlug(placeSlug) || {
    id: "custom",
    name: placeSlug.charAt(0).toUpperCase() + placeSlug.slice(1),
    slug: placeSlug,
    description: `All independent reviews and cultural verdicts tagged in ${placeSlug}.`,
  };

  const posts = localDB.getPosts({ status: "published", placeSlug });

  return (
    <div className="flex flex-col gap-10">
      {/* Place Header */}
      <div className="bg-[#F3ECE1] p-8 sm:p-12 rounded-3xl border border-[#1F1814]/15 flex flex-col gap-4 relative overflow-hidden">
        <div className="flex items-center gap-2 relative z-10">
          <Badge variant="marigold">📍 Geotagged Hub</Badge>
          <span className="font-ui text-xs font-semibold text-[#1F1814]/70">{posts.length} published dispatches</span>
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#1F1814] relative z-10">
          {place.name}
        </h1>
        <p className="font-body text-base sm:text-lg text-[#1F1814]/80 max-w-2xl relative z-10">
          {place.description}
        </p>
        <div className="pt-4 relative z-10">
          <Link
            href="/dashboard/new"
            className="px-6 py-3 rounded-full font-ui text-sm font-semibold bg-[#C2255C] text-[#FBF6EE] hover:bg-[#9B1B4A] transition-all shadow-md inline-flex items-center gap-2"
          >
            <span>✍️</span>
            <span>Publish Review in {place.name} →</span>
          </Link>
        </div>
        <div
          className="absolute -right-6 -bottom-10 text-[#1F1814]/5 font-display font-bold select-none pointer-events-none"
          style={{ fontSize: "12rem", lineHeight: 1 }}
          aria-hidden="true"
        >
          {place.name.charAt(0)}
        </div>
      </div>

      {/* Posts inside this place */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-[#1F1814]/10 pb-4">
          <h2 className="font-display text-2xl font-bold text-[#1F1814]">
            Dispatches from {place.name}
          </h2>
          <Link href="/explore" className="font-ui text-xs font-semibold text-[#C2255C] hover:underline">
            ← Back to All Places
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="p-16 text-center bg-[#F3ECE1] rounded-2xl border border-[#1F1814]/15 flex flex-col items-center gap-4">
            <span className="text-5xl">🫖</span>
            <h3 className="font-display text-2xl font-bold text-[#1F1814]">No verdicts inside {place.name} yet.</h3>
            <p className="font-body text-sm text-[#1F1814]/70 max-w-md">
              Are you familiar with the chai khanas, lawn drops, or cultural spots in {place.name}? Share your review with the community.
            </p>
            <Link
              href="/dashboard/new"
              className="px-6 py-3 rounded-full font-ui text-sm font-semibold bg-[#C2255C] text-[#FBF6EE] hover:bg-[#9B1B4A] transition-all shadow-sm"
            >
              + Write the First {place.name} Dispatch
            </Link>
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
