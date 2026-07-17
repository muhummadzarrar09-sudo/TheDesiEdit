import React from "react";

interface PostBodyProps {
  content: string;
}

export const PostBody: React.FC<PostBodyProps> = ({ content }) => {
  return (
    <div className="prose prose-lg max-w-none font-body text-[#1F1814] leading-relaxed py-6 whitespace-pre-wrap">
      {content}
    </div>
  );
};
