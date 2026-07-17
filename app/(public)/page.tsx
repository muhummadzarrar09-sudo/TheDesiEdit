import React from "react";
import Link from "next/link";
import { localDB } from "@/lib/supabase";
import { PostCard } from "@/components/post/post-card";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  const posts = localDB.getPosts({ status: "published" });
  const places = localDB.getPlaces();

  const featuredPost = posts[0];
  const remainingPosts = posts.slice(1);

  return (
    <div className="flex flex-col gap-12">
      {/* Hero Banner Section */}
      <section className="relative bg-[#F3ECE1] border border-[#1F1814]/15 rounded-3xl p-8 sm:p-12 overflow-hidden shadow-sm">
        <div className="max-w-3xl flex flex-col gap-6 relative z-10">
          <div className="flex items-center gap-3">
            <Badge variant="rani">Issue № 048</Badge>
            <span className="font-ui text-xs font-semibold text-[#1F1814]/70 uppercase tracking-widest">
              Location-Tagged Publishing
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#1F1814] leading-tight">
            Desi life, <em className="italic font-normal text-[#C2255C]">honestly</em> reviewed across Pakistan &amp; beyond.
          </h1>
          <p className="font-body text-base sm:text-lg text-[#1F1814]/80 leading-relaxed">
            Welcome to the public discovery layer. Browse verified verdicts tagged by exact city, explore independent writer profiles, or sign in to your desk to publish your own cultural dispatches.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/explore"
              className="px-6 py-3 rounded-full font-ui text-sm font-semibold bg-[#C2255C] text-[#FBF6EE] hover:bg-[#9B1B4A] transition-all shadow-md"
            >
              Explore by Place Map →
            </Link>
            <Link
              href="/signup"
              className="px-6 py-3 rounded-full font-ui text-sm font-semibold bg-[#3E5B4B] text-[#FBF6EE] hover:bg-[#2C4136] transition-all shadow-sm"
            >
              Become a Writer
            </Link>
          </div>
        </div>
        <div
          className="absolute -right-8 -bottom-16 text-[#1F1814]/5 font-urdu font-bold select-none pointer-events-none"
          style={{ fontSize: "16rem", lineHeight: 1 }}
          lang="ur"
          aria-hidden="true"
        >
          حقیقت
        </div>
      </section>

      {/* Place Filter Chips */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#1F1814]">Explore by Location</h2>
          <Link href="/explore" className="font-ui text-xs font-semibold text-[#C2255C] hover:underline">
            View all cities →
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {places.map((place) => (
            <Link
              key={place.id}
              href={`/places/${place.slug}`}
              className="px-5 py-2.5 rounded-2xl bg-[#F3ECE1] border border-[#1F1814]/15 hover:border-[#C2255C] hover:bg-[#FBF6EE] font-ui text-sm font-semibold text-[#1F1814] transition-all flex items-center gap-2 shadow-sm"
            >
              <span>📍</span>
              <span>{place.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured & Trending Posts Feed */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-[#1F1814]/10 pb-4">
          <h2 className="font-display text-2xl font-bold text-[#1F1814]">Latest &amp; Trending Verdicts</h2>
          <span className="font-ui text-xs text-[#1F1814]/60">{posts.length} published dispatches</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPost && <PostCard post={featuredPost} featured={true} />}
          {remainingPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
