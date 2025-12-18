import { useState } from 'react';
import { Search, UserPlus, UserCheck, UserMinus, MoreVertical } from 'lucide-react';

interface Friend {
  id: number;
  name: string;
  avatar: string;
  bio: string;
  followers: number;
  poems: number;
  status: 'friend' | 'pending' | 'suggested';
  online: boolean;
}

const mockFriends: Friend[] = [
  { id: 1, name: '美月', avatar: '美月', bio: '月と自然を愛する詩人', followers: 1234, poems: 45, status: 'friend', online: true },
  { id: 2, name: '秋香', avatar: '秋香', bio: '秋の風景を詩に込めて', followers: 2156, poems: 67, status: 'friend', online: true },
  { id: 3, name: '南風', avatar: '南風', bio: '夕暮れの美しさを探求', followers: 987, poems: 32, status: 'friend', online: false },
  { id: 4, name: '宝鈴', avatar: '宝鈴', bio: '春の花を詠む', followers: 1567, poems: 54, status: 'friend', online: false },
  { id: 5, name: '金杏', avatar: '金杏', bio: '夜空と星の詩人', followers: 3421, poems: 89, status: 'pending', online: true },
  { id: 6, name: '国俊', avatar: '国俊', bio: '禅と自然の調和', followers: 2890, poems: 71, status: 'pending', online: false },
  { id: 7, name: '蘭芳', avatar: '蘭芳', bio: '海の波を詩に', followers: 1823, poems: 43, status: 'suggested', online: true },
  { id: 8, name: '海灯', avatar: '海灯', bio: '古寺と黄昏', followers: 2341, poems: 58, status: 'suggested', online: false },
];

export function FriendsScreen() {
  const [activeTab, setActiveTab] = useState<'friends' | 'pending' | 'suggested'>('friends');
  const [searchQuery, setSearchQuery] = useState('');
  const [friends, setFriends] = useState<Friend[]>(mockFriends);

  const filteredFriends = friends.filter(friend => {
    const matchesSearch = friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         friend.bio.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = friend.status === activeTab || 
                      (activeTab === 'friends' && friend.status === 'friend') ||
                      (activeTab === 'pending' && friend.status === 'pending') ||
                      (activeTab === 'suggested' && friend.status === 'suggested');
    return matchesSearch && matchesTab;
  });

  const handleAddFriend = (friendId: number) => {
    setFriends(friends.map(f => 
      f.id === friendId ? { ...f, status: 'pending' as const } : f
    ));
  };

  const handleAcceptFriend = (friendId: number) => {
    setFriends(friends.map(f => 
      f.id === friendId ? { ...f, status: 'friend' as const } : f
    ));
  };

  const handleRemoveFriend = (friendId: number) => {
    setFriends(friends.map(f => 
      f.id === friendId ? { ...f, status: 'suggested' as const } : f
    ));
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 overflow-hidden">
      <div className="h-full flex flex-col max-w-6xl mx-auto">
        {/* Header */}
        <div className="p-6 bg-black/20 backdrop-blur-xl border-b border-white/10">
          <h2 className="text-white text-2xl mb-4">友達</h2>
          
          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
            <input
              type="text"
              placeholder="友達を検索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-full py-2 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:border-white/40"
            />
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('friends')}
              className={`
                flex-1 py-2 px-4 rounded-full transition-all
                ${activeTab === 'friends' 
                  ? 'bg-white text-gray-900' 
                  : 'bg-white/10 text-white hover:bg-white/20'
                }
              `}
            >
              友達 ({friends.filter(f => f.status === 'friend').length})
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`
                flex-1 py-2 px-4 rounded-full transition-all
                ${activeTab === 'pending' 
                  ? 'bg-white text-gray-900' 
                  : 'bg-white/10 text-white hover:bg-white/20'
                }
              `}
            >
              リクエスト ({friends.filter(f => f.status === 'pending').length})
            </button>
            <button
              onClick={() => setActiveTab('suggested')}
              className={`
                flex-1 py-2 px-4 rounded-full transition-all
                ${activeTab === 'suggested' 
                  ? 'bg-white text-gray-900' 
                  : 'bg-white/10 text-white hover:bg-white/20'
                }
              `}
            >
              おすすめ ({friends.filter(f => f.status === 'suggested').length})
            </button>
          </div>
        </div>

        {/* Friends List */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFriends.map(friend => (
              <div
                key={friend.id}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 hover:bg-white/15 transition-all"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl">
                      {friend.avatar}
                    </div>
                    {friend.online && (
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-white text-lg">{friend.name}</h3>
                        <p className="text-white/60 text-sm">{friend.bio}</p>
                      </div>
                      <button className="text-white/50 hover:text-white hover:bg-white/10 p-1 rounded-full transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Stats */}
                    <div className="flex gap-4 mb-3">
                      <div className="text-center">
                        <div className="text-white">{friend.poems}</div>
                        <div className="text-white/50 text-sm">詩</div>
                      </div>
                      <div className="text-center">
                        <div className="text-white">{friend.followers.toLocaleString()}</div>
                        <div className="text-white/50 text-sm">フォロワー</div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      {friend.status === 'friend' && (
                        <>
                          <button className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 px-4 rounded-full transition-all flex items-center justify-center gap-2">
                            <UserCheck className="w-4 h-4" />
                            友達
                          </button>
                          <button
                            onClick={() => handleRemoveFriend(friend.id)}
                            className="bg-white/10 hover:bg-red-500/20 text-white hover:text-red-400 p-2 rounded-full transition-all"
                          >
                            <UserMinus className="w-5 h-5" />
                          </button>
                        </>
                      )}

                      {friend.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleAcceptFriend(friend.id)}
                            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white py-2 px-4 rounded-full transition-all"
                          >
                            承認
                          </button>
                          <button
                            onClick={() => handleRemoveFriend(friend.id)}
                            className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 px-4 rounded-full transition-all"
                          >
                            拒否
                          </button>
                        </>
                      )}

                      {friend.status === 'suggested' && (
                        <button
                          onClick={() => handleAddFriend(friend.id)}
                          className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white py-2 px-4 rounded-full transition-all flex items-center justify-center gap-2"
                        >
                          <UserPlus className="w-4 h-4" />
                          友達追加
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredFriends.length === 0 && (
            <div className="text-center text-white/50 mt-20">
              <UserPlus className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-xl">友達が見つかりません</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
