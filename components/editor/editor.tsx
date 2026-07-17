"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { localDB, Post, Place } from "@/lib/supabase";
import { useRouter } from "next/navigation";

interface EditorProps {
  initialPost?: Post;
  places: Place[];
  authorId: string;
}

export const Editor: React.FC<EditorProps> = ({ initialPost, places, authorId }) => {
  const router = useRouter();
  const [title, setTitle] = useState(initialPost?.title || "");
  const [slug, setSlug] = useState(initialPost?.slug || "");
  const [content, setContent] = useState(initialPost?.content || "");
  const [placeId, setPlaceId] = useState(initialPost?.placeId || (places[0]?.id || ""));
  const [coverImage, setCoverImage] = useState(initialPost?.coverImage || "/images/review-chai-khana.jpg");
  const [status, setStatus] = useState<"draft" | "published">(initialPost?.status || "draft");
  const [activeTab, setActiveTab] = useState<"write" | "preview">("write");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (!initialPost) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setSlug(generatedSlug);
    }
  };

  const handleSave = async (targetStatus: "draft" | "published") => {
    if (!title.trim() || !content.trim()) {
      setMessage("Please enter both a title and post content.");
      return;
    }
    setSaving(true);
    setMessage("");

    const selectedPlace = places.find((p) => p.id === placeId) || {
      id: placeId,
      name: "Islamabad",
      slug: "islamabad",
    };

    try {
      if (initialPost) {
        localDB.updatePost(initialPost.id, {
          title,
          slug: slug || initialPost.slug,
          content,
          placeId: selectedPlace.id,
          placeTag: selectedPlace.name,
          coverImage,
          status: targetStatus,
          publishedAt: targetStatus === "published" ? new Date().toISOString() : initialPost.publishedAt,
        });
      } else {
        localDB.createPost({
          authorId,
          title,
          slug: slug || `post-${Date.now()}`,
          content,
          placeId: selectedPlace.id,
          placeTag: selectedPlace.name,
          coverImage,
          status: targetStatus,
          publishedAt: targetStatus === "published" ? new Date().toISOString() : undefined,
        });
      }
      setMessage(`✓ Successfully saved as ${targetStatus}! Redirecting...`);
      setTimeout(() => {
        router.push(targetStatus === "published" ? "/dashboard" : "/dashboard/drafts");
      }, 1000);
    } catch (err) {
      setMessage("Error saving post.");
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">
      {/* Editor Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface p-6 rounded-2xl border border-ink/15 shadow-sm">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            {initialPost ? "Edit Verdict & Review" : "Craft New Verdict"}
          </h1>
          <p className="text-sm font-body text-ink/70 mt-1">
            Tag your review to a specific Desi location so visitors can discover it on the map and explore feed.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            onClick={() => handleSave("draft")}
            disabled={saving}
          >
            Save Draft
          </Button>
          <Button
            variant="primary"
            onClick={() => handleSave("published")}
            disabled={saving}
          >
            Publish Now →
          </Button>
        </div>
      </div>

      {message && (
        <div className="p-4 rounded-xl bg-marigold/20 border border-marigold text-ink font-ui text-sm font-semibold flex items-center justify-between">
          <span>{message}</span>
        </div>
      )}

      {/* Main Metadata Form */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 flex flex-col gap-6 bg-surface p-6 rounded-2xl border border-ink/15">
          <Input
            label="Post Title"
            placeholder="e.g. The rooftop chai khana everyone is posting about"
            value={title}
            onChange={handleTitleChange}
          />
          <Input
            label="URL Slug"
            placeholder="rooftop-chai-khana-islamabad"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-6 bg-surface p-6 rounded-2xl border border-ink/15">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs uppercase tracking-wider font-ui font-semibold text-ink/70">
              Location / Place Tag
            </label>
            <select
              value={placeId}
              onChange={(e) => setPlaceId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-bg border border-ink/15 text-ink font-ui focus:outline-none focus:border-accent"
            >
              {places.map((place) => (
                <option key={place.id} value={place.id}>
                  📍 {place.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs uppercase tracking-wider font-ui font-semibold text-ink/70">
              Cover Image URL
            </label>
            <select
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-bg border border-ink/15 text-ink font-ui focus:outline-none focus:border-accent"
            >
              <option value="/images/review-chai-khana.jpg">🍵 Chai Khana Cover</option>
              <option value="/images/hero-fabric.jpg">🧵 Lawn Fabric Cover</option>
              <option value="/images/hero-wedding.jpg">💍 Shaadi / Wedding Cover</option>
              <option value="/images/og-cover.jpg">🫖 Classic Paisleys Cover</option>
            </select>
          </div>
        </div>
      </div>

      {/* Editor & Preview Tabs */}
      <div className="bg-surface rounded-2xl border border-ink/15 overflow-hidden shadow-sm">
        <div className="flex items-center border-b border-ink/15 px-6 bg-bg/50">
          <button
            onClick={() => setActiveTab("write")}
            className={`py-4 px-6 font-ui text-sm font-semibold border-b-2 transition-all ${
              activeTab === "write"
                ? "border-accent text-accent"
                : "border-transparent text-ink/60 hover:text-ink"
            }`}
          >
            ✍️ Markdown Editor
          </button>
          <button
            onClick={() => setActiveTab("preview")}
            className={`py-4 px-6 font-ui text-sm font-semibold border-b-2 transition-all ${
              activeTab === "preview"
                ? "border-accent text-accent"
                : "border-transparent text-ink/60 hover:text-ink"
            }`}
          >
            👁️ Live Preview
          </button>
        </div>

        <div className="p-6">
          {activeTab === "write" ? (
            <textarea
              rows={16}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your honest review in Markdown. Share verified prices, ambiance notes, doodh patti quality, and final verdict..."
              className="w-full p-6 rounded-xl bg-bg border border-ink/15 text-ink font-body text-base leading-relaxed focus:outline-none focus:border-accent resize-y"
            />
          ) : (
            <div className="prose prose-lg max-w-none font-body text-ink leading-relaxed p-6 bg-bg rounded-xl border border-ink/15 min-h-[360px] whitespace-pre-wrap">
              <h2 className="font-display text-3xl font-bold text-ink mb-4">{title || "Untitled Verdict"}</h2>
              <div className="flex items-center gap-2 mb-6">
                <Badge variant="rani">📍 {places.find((p) => p.id === placeId)?.name || "Location"}</Badge>
                <Badge variant="neutral">{status.toUpperCase()}</Badge>
              </div>
              {content ? content : <span className="text-ink/40 italic">No content written yet...</span>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
