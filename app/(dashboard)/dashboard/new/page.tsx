"use client";

import React, { useEffect, useState } from "react";
import { Editor } from "@/components/editor/editor";
import { localDB, Place } from "@/lib/supabase";
import { getCurrentUser } from "@/lib/auth";

export default function NewPostPage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [authorId, setAuthorId] = useState("22222222-2222-2222-2222-222222222202");

  useEffect(() => {
    setPlaces(localDB.getPlaces());
    getCurrentUser().then((u) => {
      if (u) setAuthorId(u.id);
    });
  }, []);

  return (
    <div className="py-4">
      <Editor places={places} authorId={authorId} />
    </div>
  );
}
