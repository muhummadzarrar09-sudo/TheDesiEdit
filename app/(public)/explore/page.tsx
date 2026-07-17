"use client";

import React, { useState } from "react";
import Link from "next/link";
import { localDB } from "@/lib/supabase";
import { PostCard } from "@/components/post/post-card";
import { Badge } from "@/components/ui/badge";

export default function ExplorePage() {
  const places = localDB.getPlaces();
  const allPosts = localDB.getPosts({ status: "published" });
  const [selectedPlace, setSelectedPlace] = useState<string>("all");

  const filteredPosts =
    selectedPlace === "all"
      ? allPosts
      : allPosts.filter((p) => p.placeTag.toLowerCase() === selectedPlace.toLowerCase() || p.place?.slug === selectedPlace);

  return (
    <div className="flex flex-col gap-10">
      {/* Explore Header */}
      <div className="flex flex-col gap-4 bg-[#F3ECE1] p-8 rounded-3xl border border-[#1F1814]/15">
        <div className="flex items-center gap-2">
          <Badge variant="rani">Public Discovery Layer</Badge>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1F1814]">
          Explore the Desi Map
        </h1>
        <p className="font-body text-base text-[#1F1814]/80 max-w-2xl">
          Filter reviews and cultural verdicts by exact city or region across Pakistan and global Desi hubs. Every post is geotagged by its writer.
        </p>

        {/* City Switcher Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-4">
          <button
            onClick={() => setSelectedPlace("all")}
            className={`px-5 py-2.5 rounded-xl font-ui text-sm font-semibold transition-all ${
              selectedPlace === "all"
                ? "bg-[#C2255C] text-white shadow-md"
                : "bg-[#FBF6EE] text-[#1F1814] border border-[#1F1814]/15 hover:bg-[#1F1814]/5"
            }`}
          >
            🌐 All Locations ({allPosts.length})
          </button>
          {places.map((place) => {
            const count = allPosts.filter((p) => p.place?.slug === place.slug || p.placeTag.toLowerCase() === place.slug).length;
            const active = selectedPlace === place.slug;
            return (
              <button
                key={place.id}
                onClick={() => setSelectedPlace(place.slug)}
                className={`px-5 py-2.5 rounded-xl font-ui text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#C2255C] text-white shadow-md"
                    : "bg-[#FBF6EE] text-[#1F1814] border border-[#1F1814]/15 hover:bg-[#1F1814]/5"
                }`}
              >
                📍 {place.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Posts Grid */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-[#1F1814]/10 pb-3">
          <h2 className="font-display text-2xl font-bold text-[#1F1814]">
            {selectedPlace === "all"
              ? "All Geotagged Posts"
              : `Posts tagged in ${places.find((p) => p.slug === selectedPlace)?.name || selectedPlace}`}
          </h2>
          <span className="font-ui text-xs text-[#1F1814]/60">{filteredPosts.length} verdicts</span>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="p-12 text-center bg-[#F3ECE1] rounded-2xl border border-[#1F1814]/15 flex flex-col items-center gap-4">
            <span className="text-4xl">📍</span>
            <h3 className="font-display text-xl font-bold text-[#1F1814]">No verdicts tagged here yet.</h3>
            <p className="font-body text-sm text-[#1F1814]/70 max-w-md">
              Be the first writer to publish a dispatch or cultural review in this location.
            </p>
            <Link
              href="/dashboard/new"
              className="px-6 py-2.5 rounded-full font-ui text-xs font-semibold bg-[#C2255C] text-[#FBF6EE] hover:bg-[#9B1B4A] transition-all"
            >
              + Write First Post →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
