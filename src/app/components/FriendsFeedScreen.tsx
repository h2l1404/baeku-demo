import { useState, useRef, useEffect } from 'react';
import { PoemCard } from './PoemCard';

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

const friendsPoems: Poem[] = [
  {
    id: 101,
    content: "友と語る夕暮れ\\\\n笑顔が心を温める\\\\n時が静かに流れる\\\\n幸せはここにある",
    author: "美月",
    authorAvatar: "美月",
    backgroundImage: "https://images.unsplash.com/photo-1699034885313-139864364c7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGdhcmRlbiUyMHBvbmR8ZW58MXx8fHwxNzY1ODUwNDEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    layout: 'center',
    imagePosition: 'background',
    likes: 1842,
    comments: 124
  },
  {
    id: 102,
    content: "朝の光が差し込む|窓辺に小鳥が歌う|新しい一日の始まり|心に希望が満ちる",
    author: "秋香",
    authorAvatar: "秋香",
    backgroundImage: "https://images.unsplash.com/photo-1535332371349-a5d229f49cb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb29uJTIwbmlnaHR8ZW58MXx8fHwxNzY1MjA5MzE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    layout: 'vertical',
    imagePosition: 'top',
    likes: 2567,
    comments: 189
  },
  {
    id: 103,
    content: "雨の日の静けさ\\\\n傘の音が心地よい\\\\n濡れた街が美しく\\\\n憂鬱も詩になる",
    author: "南風",
    authorAvatar: "南風",
    backgroundImage: "https://images.unsplash.com/photo-1490735891913-40897cdaafd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBza3l8ZW58MXx8fHwxNzY1MjA1NDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    layout: 'left',
    imagePosition: 'background',
    likes: 1234,
    comments: 87
  },
  {
    id: 104,
    content: "冬の朝白い息|凍える手を温める|コーヒーの香り|小さな幸せ見つける",
    author: "宝鈴",
    authorAvatar: "宝鈴",
    backgroundImage: "https://images.unsplash.com/photo-1522383225653-ed111181a951?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVycnklMjBibG9zc29tfGVufDF8fHx8MTc2NTE3MDMyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    layout: 'vertical',
    imagePosition: 'bottom',
    likes: 1987,
    comments: 145
  },
  {
    id: 105,
    content: "満天の星空の下\\\\n焚き火を囲む友と\\\\n語り合う夜は長く\\\\n心が満たされる",
    author: "金杏",
    authorAvatar: "金杏",
    backgroundImage: "https://images.unsplash.com/photo-1618565917118-723caea78e02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMHN0YXJzfGVufDF8fHx8MTc2NTE4MjMwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    layout: 'center',
    imagePosition: 'background',
    likes: 3654,
    comments: 267
  },
  {
    id: 106,
    content: "故郷の山河遠く|思い出は心の中|いつか帰る日を夢見て|今を生きる",
    author: "国俊",
    authorAvatar: "国俊",
    backgroundImage: "https://images.unsplash.com/photo-1616605203947-1668f112dafa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMGxha2UlMjBtb3VudGFpbnxlbnwxfHx8fDE3NjU4NTA0MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    layout: 'vertical',
    imagePosition: 'top',
    likes: 2134,
    comments: 156
  },
  {
    id: 107,
    content: "本を読む静かな午後\\\\n紅茶の湯気が立ち昇る\\\\n物語の世界へ旅立つ\\\\n現実を忘れる至福",
    author: "蘭芳",
    authorAvatar: "蘭芳",
    backgroundImage: "https://images.unsplash.com/photo-1514747975201-4715db583da9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHdhdmVzfGVufDF8fHx8MTc2NTE1MzYxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    layout: 'right',
    imagePosition: 'bottom',
    likes: 1678,
    comments: 98
  },
  {
    id: 108,
    content: "夢の中で会う人|目覚めても忘れない|不思議な縁を感じて|また眠りにつく",
    author: "海灯",
    authorAvatar: "海灯",
    backgroundImage: "https://images.unsplash.com/photo-1492571350019-22de08371fd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHRlbXBsZXxlbnwxfHx8fDE3NjUyNDIzMDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    layout: 'vertical',
    imagePosition: 'background',
    likes: 2456,
    comments: 178
  },
  {
    id: 109,
    content: "散歩道に咲く花\\\\n名前は知らないけれど\\\\n美しさに心奪われ\\\\n立ち止まって見つめる",
    author: "明慧",
    authorAvatar: "明慧",
    backgroundImage: "https://images.unsplash.com/photo-1636893580433-5ac59809bb13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMG5hdHVyZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjUyODM5NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    layout: 'center',
    imagePosition: 'top',
    likes: 2987,
    comments: 215
  },
  {
    id: 110,
    content: "手紙を書く静かな夜|ペンを走らせる音だけ|言葉を選びながら|想いを紙に込める",
    author: "清梅",
    authorAvatar: "清梅",
    backgroundImage: "https://images.unsplash.com/photo-1694100381966-5cf52917d452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXR1bW4lMjBmb3Jlc3QlMjBwYXRofGVufDF8fHx8MTc2NTgxNDcxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    layout: 'vertical',
    imagePosition: 'bottom',
    likes: 1543,
    comments: 112
  },
];

export function FriendsFeedScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(0);
    setTouchStart(e.targetTouches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientY);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isSwipeUp = distance > minSwipeDistance;
    const isSwipeDown = distance < -minSwipeDistance;
    
    if (isSwipeUp && currentIndex < friendsPoems.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
    
    if (isSwipeDown && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.deltaY > 0 && currentIndex < friendsPoems.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else if (e.deltaY < 0 && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: currentIndex * window.innerHeight,
        behavior: 'smooth'
      });
    }
  }, [currentIndex]);

  return (
    <div 
      ref={containerRef}
      className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {friendsPoems.map((poem, index) => (
        <div key={poem.id} className="h-screen w-full snap-start">
          <PoemCard 
            poem={poem} 
            isActive={index === currentIndex}
          />
        </div>
      ))}
    </div>
  );
}
