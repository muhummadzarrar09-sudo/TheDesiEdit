"use client";

import React, { useEffect, useState } from "react";
import { Editor } from "@/components/editor/editor";
import { localDB, Post, Place } from "@/lib/supabase";
import { getCurrentUser } from "@/lib/auth";

export default function EditPostPage({ params }: { params: { postId: string } }) {
  const [post, setPost] = useState<Post | undefined>(undefined);
  const [places, setPlaces] = useState<Place[]>([]);
  const [authorId, setAuthorId] = useState("22222222-2222-2222-2222-222222222202");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPlaces(localDB.getPlaces());
    const fetched = localDB.getPostBySlug(params.postId);
    setPost(fetched);
    getCurrentUser().then((u) => {
      if (u) setAuthorId(u.id);
      setLoading(false);
    });
  }, [params.postId]);

  if (loading) {
    return <div className="p-12 text-center font-ui text-sm text-[#1F1814]/60">Loading editor...</div>;
  }

  if (!post) {
    return (
      <div className="p-16 text-center bg-[#F3ECE1] rounded-2xl border border-[#1F1814]/15 flex flex-col items-center gap-4">
        <h3 className="font-display text-xl font-bold text-[#1F1814]">Post not found</h3>
        <p className="font-body text-sm text-[#1F1814]/70">This post may have been deleted or moved.</p>
      </div>
    );
  }

  return (
    <div className="py-4">
      <Editor initialPost={post} places={places} authorId={authorId} />
    </div>
  );
}
