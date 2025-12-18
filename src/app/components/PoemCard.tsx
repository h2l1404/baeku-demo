'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ActionBar } from './ActionBar';

/* =====================
   PoemCard.tsx
===================== */
interface Poem {
  id: number;
  content: string;
  author: string;
  authorAvatar: string;
  backgroundImage?: string;
  backgroundColor?: string;
  layout: 'center' | 'left' | 'right' | 'vertical';
  imagePosition: 'background' | 'top' | 'bottom';
  likes: number;
  comments: number;
}

interface PoemCardProps {
  poem: Poem;
  isActive: boolean;
}

export function PoemCard({ poem, isActive }: PoemCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likes, setLikes] = useState(poem.likes);

  const handleLike = () => {
    setLikes((v) => (isLiked ? v - 1 : v + 1));
    setIsLiked((v) => !v);
  };

  const isVertical = poem.layout === 'vertical';

  return (
    <div className="relative h-full w-full flex items-center justify-center overflow-hidden">
      {/* ===== Content ===== */}
      <div className="relative w-full max-w-5xl px-6 text-white">
        {poem.imagePosition === 'top' && poem.backgroundImage && (
          <Image
            src={poem.backgroundImage}
            alt=""
            width={800}
            height={400}
            className="mx-auto mb-8 h-56 w-full max-w-2xl rounded-2xl object-cover"
          />
        )}

        {isVertical ? (
          <div className="flex justify-center gap-10">
            {poem.content.split('|').map((line, i) => (
              <div
                key={i}
                style={{ writingMode: 'vertical-rl', letterSpacing: '0.25em' }}
                className="text-xl drop-shadow-lg"
              >
                {line}
              </div>
            ))}
          </div>
        ) : (
          <p className="whitespace-pre-line text-center leading-loose drop-shadow-lg">
            {poem.content}
          </p>
        )}

        {/* Author */}
        <div className="mt-8 flex justify-center items-center gap-3 text-white/90">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            {poem.authorAvatar}
          </div>
          <span>{poem.author}</span>
        </div>

        {poem.imagePosition === 'bottom' && poem.backgroundImage && (
          <Image
            src={poem.backgroundImage}
            alt=""
            width={800}
            height={400}
            className="mx-auto mt-8 h-56 w-full max-w-2xl rounded-2xl object-cover"
          />
        )}
      </div>

      {/* ===== Action bar ===== */}
      {isActive && (
        <ActionBar
          likes={likes}
          comments={poem.comments}
          isLiked={isLiked}
          isSaved={isSaved}
          onLike={handleLike}
          onSave={() => setIsSaved((v) => !v)}
        />
      )}
    </div>
  );
}
