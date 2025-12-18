'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { PoemCard } from './components/PoemCard';

/* =====================
 Types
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

/* =====================
 Mock data
===================== */
const mockPoems: Poem[] = [{ id: 1, content: "月が山頂に昇る\\n風が優しく歌う\\n心は白い雲のよう\\n青い空に浮かぶ", author: "美月", authorAvatar: "美月", backgroundImage: "https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjUyMjUwMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", layout: 'center', imagePosition: 'background', likes: 1234, comments: 89 }, { id: 2, content: "秋の月明かり|木の影揺れる|心に思い出|遠い人の面影", author: "秋香", authorAvatar: "秋香", backgroundImage: "https://images.unsplash.com/photo-1535332371349-a5d229f49cb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb29uJTIwbmlnaHR8ZW58MXx8fHwxNzY1MjA5MzE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", layout: 'vertical', imagePosition: 'top', likes: 2156, comments: 143 }, { id: 3, content: "夕暮れの紫色\\n寂しい秋の午後\\n昔を思い出す\\n二人で歩いた道", author: "南風", authorAvatar: "南風", backgroundImage: "https://images.unsplash.com/photo-1490735891913-40897cdaafd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBza3l8ZW58MXx8fHwxNzY1MjA1NDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", layout: 'left', imagePosition: 'background', likes: 987, comments: 56 }, { id: 4, content: "桜の花びら散る|朝露が光る|春がそっと来る|心に平和宿る", author: "宝鈴", authorAvatar: "宝鈴", backgroundImage: "https://images.unsplash.com/photo-1522383225653-ed111181a951?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVycnklMjBibG9zc29tfGVufDF8fHx8MTc2NTE3MDMyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", layout: 'vertical', imagePosition: 'bottom', likes: 1567, comments: 92 }, { id: 5, content: "夜空に星が輝く\\n縁側で虫の声\\n心は雲のように軽く\\n高い空へ舞い上がる", author: "金杏", authorAvatar: "金杏", backgroundImage: "https://images.unsplash.com/photo-1618565917118-723caea78e02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMHN0YXJzfGVufDF8fHx8MTc2NTE4MjMwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", layout: 'center', imagePosition: 'background', likes: 3421, comments: 234 }, { id: 6, content: "緑の竹が揺れる|夏の風そよぐ|静寂の中の禅|魂が清らかに", author: "国俊", authorAvatar: "国俊", backgroundImage: "https://images.unsplash.com/photo-1531021713651-fdd4ac075ac1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW1ib28lMjBmb3Jlc3R8ZW58MXx8fHwxNzY1MTkzNDIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", layout: 'vertical', imagePosition: 'top', likes: 2890, comments: 178 }, { id: 7, content: "青い海に波が寄せる\\nふと君を思い出す\\n風が歌を運ぶ\\n遠い天地へ", author: "蘭芳", authorAvatar: "蘭芳", backgroundImage: "https://images.unsplash.com/photo-1514747975201-4715db583da9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHdhdmVzfGVufDF8fHx8MTc2NTE1MzYxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", layout: 'right', imagePosition: 'bottom', likes: 1823, comments: 112 }, { id: 8, content: "古い寺院静か|夕方の鐘が響く|黄色い葉が落ちる|時が永遠に流れる", author: "海灯", authorAvatar: "海灯", backgroundImage: "https://images.unsplash.com/photo-1492571350019-22de08371fd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHRlbXBsZXxlbnwxfHx8fDE3NjUyNDIzMDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", layout: 'vertical', imagePosition: 'background', likes: 2341, comments: 167 }, { id: 9, content: "孤独な禅の石\\n緑の苔に覆われ\\n万物は静かなまま\\n心が安らぐ", author: "明慧", authorAvatar: "明慧", backgroundImage: "https://images.unsplash.com/photo-1636893580433-5ac59809bb13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMG5hdHVyZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjUyODM5NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", layout: 'center', imagePosition: 'top', likes: 3142, comments: 201 }, { id: 10, content: "深い森の静けさ\\n冷たい風に葉が舞う\\n人生は川の流れ\\n源へと戻り続ける", author: "清梅", authorAvatar: "清梅", backgroundImage: "https://images.unsplash.com/photo-1714099351850-452825883d41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGdhcmRlbiUyMHdhdGVyfGVufDF8fHx8MTc2NTMzMDE1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", layout: 'left', imagePosition: 'bottom', likes: 1678, comments: 94 }, { id: 11, content: "冷たい朝霧|白い雲が流れる|心の静けさ|秋の水のように澄む", author: "玉蘭", authorAvatar: "玉蘭", backgroundImage: "https://images.unsplash.com/photo-1667028320274-ebfd124e4e65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXR1bW4lMjBtYXBsZSUyMGxlYXZlc3xlbnwxfHx8fDE3NjUyNDI4MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", layout: 'vertical', imagePosition: 'top', likes: 2567, comments: 156 }, { id: 12, content: "春が訪れ花が咲く\\n万物が新しくなる\\n心が喜びに満ちる\\n明るい明日を迎える", author: "平安", authorAvatar: "平安", backgroundImage: "https://images.unsplash.com/photo-1721171997259-f92234b58b6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBtb3VudGFpbiUyMHNpbGhvdWV0dGV8ZW58MXx8fHwxNzY1MjIyMDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", layout: 'center', imagePosition: 'bottom', likes: 1945, comments: 123 }];

/* =====================
 Page
===================== */
export default function Page() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [offsetY, setOffsetY] = useState(0);

  const isAnimating = useRef(false);
  const wheelDelta = useRef(0);

  /* ===== Clamp index ===== */
  const clampIndex = useCallback((next: number) => {
    return Math.max(0, Math.min(mockPoems.length - 1, next));
  }, []);

  /* ===== Go to index ===== */
  const goTo = useCallback(
    (next: number) => {
      if (isAnimating.current) return;

      isAnimating.current = true;
      setCurrentIndex(clampIndex(next));

      setTimeout(() => {
        isAnimating.current = false;
      }, 500);
    },
    [clampIndex]
  );

  /* ===== Update translateY ===== */
  useEffect(() => {
    setOffsetY(-currentIndex * window.innerHeight);
  }, [currentIndex]);

  /* =====================
   Wheel (desktop)
  ===================== */
  const handleWheel = (e: React.WheelEvent) => {
    if (isAnimating.current) return;

    wheelDelta.current += e.deltaY;

    const isFirst = currentIndex === 0;
    const isLast = currentIndex === mockPoems.length - 1;

    let resistance = 1;
    const MAX_OVERSCROLL = 120; // px

    // resistance ở đầu & cuối
    if (
      (isFirst && wheelDelta.current < 0) ||
      (isLast && wheelDelta.current > 0)
    ) {
      resistance = 0.25;
    }

    const nextOffset =
      -currentIndex * window.innerHeight -
      wheelDelta.current * 0.4 * resistance;

    // giới hạn overscroll
    const maxOffset =
      -currentIndex * window.innerHeight + MAX_OVERSCROLL;
    const minOffset =
      -currentIndex * window.innerHeight - MAX_OVERSCROLL;

    setOffsetY(Math.min(maxOffset, Math.max(minOffset, nextOffset)));

    // đổi bài nếu đủ lực
    if (Math.abs(wheelDelta.current) > 140) {
      if (wheelDelta.current > 0 && !isLast) {
        goTo(currentIndex + 1);
      } else if (wheelDelta.current < 0 && !isFirst) {
        goTo(currentIndex - 1);
      } else {
        // 🚑 bounce về vị trí cũ
        setOffsetY(-currentIndex * window.innerHeight);
      }

      wheelDelta.current = 0;
    }
  };


  /* =====================
   Keyboard ↑ ↓
  ===================== */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isAnimating.current) return;

      if (e.key === 'ArrowDown') {
        goTo(currentIndex + 1);
      }

      if (e.key === 'ArrowUp') {
        goTo(currentIndex - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, goTo]);

  /* =====================
   Touch (mobile)
  ===================== */
  const touchStartY = useRef(0);
  const touchEndY = useRef(0);
  const MIN_SWIPE = 60;

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.targetTouches[0].clientY;
    touchEndY.current = 0;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndY.current = e.targetTouches[0].clientY;
    const delta = touchStartY.current - touchEndY.current;

    setOffsetY(
      -currentIndex * window.innerHeight - delta * 0.6
    );
  };

  const onTouchEnd = () => {
    const distance = touchStartY.current - touchEndY.current;
    const isFirst = currentIndex === 0;
    const isLast = currentIndex === mockPoems.length - 1;

    if (Math.abs(distance) < MIN_SWIPE) {
      setOffsetY(-currentIndex * window.innerHeight);
      return;
    }

    if (distance > 0 && !isLast) {
      goTo(currentIndex + 1);
    } else if (distance < 0 && !isFirst) {
      goTo(currentIndex - 1);
    } else {
      // 🚑 bounce back
      setOffsetY(-currentIndex * window.innerHeight);
    }
  };


  /* =====================
   Render
  ===================== */
  return (
    <main className="h-screen w-full bg-black text-white overflow-hidden">
      {/* Feed */}
      <div
        className="h-screen w-full overflow-hidden"
        onWheel={handleWheel}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="will-change-transform transition-transform duration-500 ease-out"
          style={{
            transform: `translateY(${offsetY}px)`,
          }}
        >
          {mockPoems.map((poem, index) => (
            <section
              key={poem.id}
              className="h-screen w-full flex items-center justify-center"
              aria-hidden={index !== currentIndex}
            >
              <PoemCard
                poem={poem}
                isActive={index === currentIndex}
              />
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
