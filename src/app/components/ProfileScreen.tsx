import { useState } from 'react';
import { Edit, MapPin, Calendar, Heart, MessageCircle, Bookmark, Grid, List } from 'lucide-react';

interface UserPoem {
  id: number;
  content: string;
  likes: number;
  comments: number;
  backgroundImage?: string;
  layout: 'center' | 'left' | 'right' | 'vertical';
}

const userProfile = {
  name: '桜子',
  avatar: '桜子',
  bio: '自然と四季の移ろいを詩に込める\n心の風景を言葉で描く',
  location: '京都、日本',
  joinDate: '2024年1月',
  followers: 3456,
  following: 234,
  poems: 78,
  totalLikes: 12543,
  coverImage: 'https://images.unsplash.com/photo-1704726135027-9c6f034cfa41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwdXNlciUyMGF2YXRhcnxlbnwxfHx8fDE3NjU4NTAxNTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
};

const userPoems: UserPoem[] = [
  {
    id: 1,
    content: '月が山頂に昇る\\風が優しく歌う',
    likes: 1234,
    comments: 89,
    backgroundImage: 'https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjUyMjUwMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    layout: 'center'
  },
  {
    id: 2,
    content: '秋の月明かり|木の影揺れる',
    likes: 2156,
    comments: 143,
    backgroundImage: 'https://images.unsplash.com/photo-1535332371349-a5d229f49cb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb29uJTIwbmlnaHR8ZW58MXx8fHwxNzY1MjA5MzE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    layout: 'vertical'
  },
  {
    id: 3,
    content: '夕暮れの紫色\\寂しい秋の午後',
    likes: 987,
    comments: 56,
    backgroundImage: 'https://images.unsplash.com/photo-1490735891913-40897cdaafd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBza3l8ZW58MXx8fHwxNzY1MjA1NDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    layout: 'left'
  },
  {
    id: 4,
    content: '桜の花びら散る|朝露が光る',
    likes: 1567,
    comments: 92,
    backgroundImage: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVycnklMjBibG9zc29tfGVufDF8fHx8MTc2NTE3MDMyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    layout: 'vertical'
  },
  {
    id: 5,
    content: '夜空に星が輝く\\縁側で虫の声',
    likes: 3421,
    comments: 234,
    backgroundImage: 'https://images.unsplash.com/photo-1618565917118-723caea78e02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMHN0YXJzfGVufDF8fHx8MTc2NTE4MjMwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    layout: 'center'
  },
  {
    id: 6,
    content: '緑の竹が揺れる|夏の風そよぐ',
    likes: 2890,
    comments: 178,
    backgroundImage: 'https://images.unsplash.com/photo-1531021713651-fdd4ac075ac1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW1ib28lMjBmb3Jlc3R8ZW58MXx8fHwxNzY1MTkzNDIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    layout: 'vertical'
  },
];

export function ProfileScreen() {
  const [activeTab, setActiveTab] = useState<'poems' | 'liked' | 'saved'>('poems');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="h-screen w-full bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 overflow-hidden">
      <div className="h-full flex flex-col">
        {/* Cover Image */}
        <div className="relative h-48 md:h-64 bg-black/20">
          <img 
            src={userProfile.coverImage} 
            alt="Cover"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/50" />
        </div>

        {/* Profile Content */}
        <div className="flex-1 overflow-y-auto -mt-20 relative z-10">
          <div className="max-w-5xl mx-auto px-6">
            {/* Profile Header */}
            <div className="bg-black/20 backdrop-blur-xl border border-white/20 rounded-2xl p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Avatar */}
                <div className="shrink-0">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-4xl ring-4 ring-white/20">
                    {userProfile.avatar}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <h1 className="text-white text-3xl mb-2">{userProfile.name}</h1>
                      <p className="text-white/70 whitespace-pre-line mb-3">{userProfile.bio}</p>
                      <div className="flex flex-wrap gap-4 text-white/50 text-sm">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {userProfile.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          参加日 {userProfile.joinDate}
                        </div>
                      </div>
                    </div>
                    
                    <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white py-2 px-6 rounded-full transition-all flex items-center justify-center gap-2 shrink-0">
                      <Edit className="w-4 h-4" />
                      編集
                    </button>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-white text-2xl">{userProfile.poems}</div>
                      <div className="text-white/50 text-sm">詩</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white text-2xl">{userProfile.followers.toLocaleString()}</div>
                      <div className="text-white/50 text-sm">フォロワー</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white text-2xl">{userProfile.following}</div>
                      <div className="text-white/50 text-sm">フォロー中</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white text-2xl">{userProfile.totalLikes.toLocaleString()}</div>
                      <div className="text-white/50 text-sm">いいね</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-black/20 backdrop-blur-xl border border-white/20 rounded-2xl p-2 mb-6 flex items-center justify-between">
              <div className="flex gap-2 flex-1">
                <button
                  onClick={() => setActiveTab('poems')}
                  className={`
                    flex-1 py-2 px-4 rounded-xl transition-all flex items-center justify-center gap-2
                    ${activeTab === 'poems' 
                      ? 'bg-white text-gray-900' 
                      : 'text-white hover:bg-white/10'
                    }
                  `}
                >
                  <Grid className="w-4 h-4" />
                  詩
                </button>
                <button
                  onClick={() => setActiveTab('liked')}
                  className={`
                    flex-1 py-2 px-4 rounded-xl transition-all flex items-center justify-center gap-2
                    ${activeTab === 'liked' 
                      ? 'bg-white text-gray-900' 
                      : 'text-white hover:bg-white/10'
                    }
                  `}
                >
                  <Heart className="w-4 h-4" />
                  いいね
                </button>
                <button
                  onClick={() => setActiveTab('saved')}
                  className={`
                    flex-1 py-2 px-4 rounded-xl transition-all flex items-center justify-center gap-2
                    ${activeTab === 'saved' 
                      ? 'bg-white text-gray-900' 
                      : 'text-white hover:bg-white/10'
                    }
                  `}
                >
                  <Bookmark className="w-4 h-4" />
                  保存済み
                </button>
              </div>

              <div className="flex gap-1 ml-2 bg-white/10 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`
                    p-2 rounded transition-all
                    ${viewMode === 'grid' ? 'bg-white text-gray-900' : 'text-white hover:bg-white/10'}
                  `}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`
                    p-2 rounded transition-all
                    ${viewMode === 'list' ? 'bg-white text-gray-900' : 'text-white hover:bg-white/10'}
                  `}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Poems Grid */}
            {activeTab === 'poems' && (
              <div className={`
                grid gap-4 pb-6
                ${viewMode === 'grid' 
                  ? 'grid-cols-2 md:grid-cols-3' 
                  : 'grid-cols-1'
                }
              `}>
                {userPoems.map(poem => (
                  <div
                    key={poem.id}
                    className={`
                      group relative overflow-hidden rounded-2xl cursor-pointer
                      ${viewMode === 'grid' ? 'aspect-[3/4]' : 'aspect-[16/9]'}
                    `}
                  >
                    {/* Background Image */}
                    <img 
                      src={poem.backgroundImage}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />

                    {/* Content */}
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <div className={`
                        text-white
                        ${poem.layout === 'vertical' ? 'writing-mode-vertical-rl text-right' : ''}
                      `}>
                        {poem.content.split('\\').map((line, i) => (
                          <div key={i}>{line}</div>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-4 text-white/90">
                        <div className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {poem.likes.toLocaleString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="w-4 h-4" />
                          {poem.comments}
                        </div>
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  </div>
                ))}
              </div>
            )}

            {(activeTab === 'liked' || activeTab === 'saved') && (
              <div className="text-center text-white/50 py-20">
                <Bookmark className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-xl">まだ{activeTab === 'liked' ? 'いいね' : '保存'}した詩がありません</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
