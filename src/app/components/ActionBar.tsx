'use client';

import { Heart, MessageCircle, Share2, Bookmark } from 'lucide-react';
import { useUI } from '../context/UIContext';

/* =====================
ActionBar.tsx
===================== */
interface ActionBarProps {
    likes: number;
    comments: number;
    isLiked: boolean;
    isSaved: boolean;
    onLike: () => void;
    onSave: () => void;
}

function formatNumber(num: number) {
    return num >= 1000 ? (num / 1000).toFixed(1) + 'k' : num.toString();
}


export function ActionBar({
    likes,
    comments,
    isLiked,
    isSaved,
    onLike,
    onSave,
}: ActionBarProps) {
    const ui = useUI();

    return (
        <div className="absolute right-4 bottom-1/2 translate-y-1/2 z-40 flex flex-col gap-5">
            <button onClick={onLike} className="flex flex-col items-center gap-1 active:scale-90">
                <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur flex items-center justify-center">
                    <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                </div>
                <span className="text-xs text-white">{formatNumber(likes)}</span>
            </button>

            <button onClick={() => ui.toggleComments()} className="flex flex-col items-center gap-1 active:scale-90">
                <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs text-white">{formatNumber(comments)}</span>
            </button>

            <button onClick={onSave} className="flex flex-col items-center gap-1 active:scale-90">
                <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur flex items-center justify-center">
                    <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-white text-white' : 'text-white'}`} />
                </div>
            </button>

            <button className="flex flex-col items-center gap-1 active:scale-90">
                <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur flex items-center justify-center">
                    <Share2 className="w-5 h-5 text-white" />
                </div>
            </button>
        </div>
    );
}