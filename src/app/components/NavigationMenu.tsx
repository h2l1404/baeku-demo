'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  Home,
  MessageCircle,
  Users,
  Settings,
  User,
  UsersRound
} from 'lucide-react';

interface MenuItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
}

export default function NavigationMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const menuItems: MenuItem[] = [
    { id: 'home', icon: Home, path: '/' },
    { id: 'friends-feed', icon: UsersRound, path: '/friends-feed' },
    { id: 'messages', icon: MessageCircle, path: '/chat' }, // 👈 QUAN TRỌNG
    { id: 'friends', icon: Users, path: '/friends' },
    { id: 'profile', icon: User, path: '/profile' },
    { id: 'settings', icon: Settings, path: '/settings' },
  ];

  return (
    <nav className="w-full md:w-20 md:h-screen bg-transparent">
      <div className="w-full h-16 md:h-full md:w-20 flex items-center md:items-start md:justify-center px-2">
        <div className="w-full md:w-20 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full md:rounded-none md:rounded-tr-xl md:rounded-br-xl shadow-lg px-2 py-1 flex items-center md:flex-col justify-center gap-1">
          <ul className="flex flex-row md:flex-col items-center justify-center gap-1 w-full">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;

              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveItem(item.id);
                      router.push(item.path);
                    }}
                    aria-label={item.id}
                    className={`w-9 h-9 flex items-center justify-center rounded-full transition-all mx-auto md:mx-0
                      ${isActive ? 'bg-white text-black' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
