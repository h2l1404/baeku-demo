import { useState } from 'react';
import { Search, Send, MoreVertical, ArrowLeft, Smile } from 'lucide-react';

interface Chat {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
}

interface Message {
  id: number;
  text: string;
  sender: 'me' | 'other';
  timestamp: string;
}

const mockChats: Chat[] = [
  { id: 1, name: '美月', avatar: '美月', lastMessage: 'あなたの詩はとても美しいです！', timestamp: '2分前', unread: 2, online: true },
  { id: 2, name: '秋香', avatar: '秋香', lastMessage: 'ありがとうございます', timestamp: '10分前', unread: 0, online: true },
  { id: 3, name: '南風', avatar: '南風', lastMessage: '新しい詩を書きました', timestamp: '1時間前', unread: 1, online: false },
  { id: 4, name: '宝鈴', avatar: '宝鈴', lastMessage: '素晴らしい作品ですね', timestamp: '3時間前', unread: 0, online: false },
  { id: 5, name: '金杏', avatar: '金杏', lastMessage: 'また会いましょう', timestamp: '昨日', unread: 0, online: true },
  { id: 6, name: '国俊', avatar: '国俊', lastMessage: '詩のコラボをしませんか？', timestamp: '2日前', unread: 0, online: false },
];

const mockMessages: Message[] = [
  { id: 1, text: 'こんにちは！', sender: 'other', timestamp: '10:30' },
  { id: 2, text: 'あなたの詩はとても美しいです！', sender: 'other', timestamp: '10:31' },
  { id: 3, text: 'ありがとうございます！', sender: 'me', timestamp: '10:32' },
  { id: 4, text: '月の詩が特に気に入りました', sender: 'other', timestamp: '10:33' },
  { id: 5, text: '嬉しいです。私も秋の詩を楽しんでいます', sender: 'me', timestamp: '10:35' },
];

export function ChatScreen() {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState<Message[]>(mockMessages);

  const filteredChats = mockChats.filter(chat => 
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (messageText.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        text: messageText,
        sender: 'me',
        timestamp: new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, newMessage]);
      setMessageText('');
    }
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex">
      {/* Chat List - Desktop always visible, Mobile hidden when chat selected */}
      <div className={`
        ${selectedChat ? 'hidden md:flex' : 'flex'} 
        flex-col w-full md:w-96 bg-black/20 backdrop-blur-xl border-r border-white/10
      `}>
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <h2 className="text-white text-2xl mb-4">メッセージ</h2>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
            <input
              type="text"
              placeholder="検索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-full py-2 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:border-white/40"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {filteredChats.map(chat => (
            <button
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className={`
                w-full p-4 flex items-center gap-3 hover:bg-white/5 transition-colors border-b border-white/5
                ${selectedChat?.id === chat.id ? 'bg-white/10' : ''}
              `}
            >
              {/* Avatar */}
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white shrink-0">
                  {chat.avatar}
                </div>
                {chat.online && (
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 text-left overflow-hidden">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white">{chat.name}</span>
                  <span className="text-white/50 text-sm">{chat.timestamp}</span>
                </div>
                <p className="text-white/60 text-sm truncate">{chat.lastMessage}</p>
              </div>

              {/* Unread Badge */}
              {chat.unread > 0 && (
                <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs shrink-0">
                  {chat.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      {selectedChat ? (
        <div className="flex-1 flex flex-col bg-black/10">
          {/* Chat Header */}
          <div className="p-4 bg-black/20 backdrop-blur-xl border-b border-white/10 flex items-center gap-3">
            <button
              onClick={() => setSelectedChat(null)}
              className="md:hidden text-white hover:bg-white/10 p-2 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white">
                {selectedChat.avatar}
              </div>
              {selectedChat.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900" />
              )}
            </div>

            <div className="flex-1">
              <h3 className="text-white">{selectedChat.name}</h3>
              <p className="text-white/50 text-sm">
                {selectedChat.online ? 'オンライン' : '最終ログイン ' + selectedChat.timestamp}
              </p>
            </div>

            <button className="text-white hover:bg-white/10 p-2 rounded-full transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`
                    max-w-xs md:max-w-md px-4 py-2 rounded-2xl
                    ${message.sender === 'me' 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-br-sm' 
                      : 'bg-white/10 backdrop-blur-xl text-white rounded-bl-sm'
                    }
                  `}
                >
                  <p>{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'me' ? 'text-white/70' : 'text-white/50'}`}>
                    {message.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 bg-black/20 backdrop-blur-xl border-t border-white/10">
            <div className="flex items-center gap-2">
              <button className="text-white hover:bg-white/10 p-2 rounded-full transition-colors">
                <Smile className="w-5 h-5" />
              </button>
              
              <input
                type="text"
                placeholder="メッセージを入力..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 bg-white/10 border border-white/20 rounded-full py-3 px-4 text-white placeholder-white/50 focus:outline-none focus:border-white/40"
              />
              
              <button
                onClick={handleSendMessage}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-3 rounded-full hover:opacity-90 transition-opacity"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center bg-black/10">
          <div className="text-center text-white/50">
            <MessageCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-xl">メッセージを選択してください</p>
          </div>
        </div>
      )}
    </div>
  );
}

function MessageCircle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
    </svg>
  );
}
