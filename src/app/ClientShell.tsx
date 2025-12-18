'use client';

import React from 'react';
import NavigationMenu from './components/NavigationMenu';
import ChatPanel from './components/ChatPanel';
import CommentPanel from './components/CommentPanel';
import { UIProvider, useUI } from './context/UIContext';

const NAV_HEIGHT = 64; // chiều cao navigation

export default function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <UIProvider>
      {/* Parent is column on mobile (nav bottom), row on desktop (nav left) */}
      <div className="relative min-h-[100dvh] w-full bg-black text-white flex flex-col md:flex-row">
        {/* Navigation: order last on mobile, first on desktop */}
        <div className="order-2 md:order-1 shrink-0">
          <NavigationMenu />
        </div>

        {/* Main + panels */}
        <div className="order-1 md:order-2 flex-1">
          <LayoutInner>{children}</LayoutInner>
        </div>
      </div>
    </UIProvider>
  );
}

function LayoutInner({ children }: { children: React.ReactNode }) {
  const { commentOpen } = useUI();
  const chatOpen = false;

  return (
    <div className="flex-1 w-full min-h-0">
      {/* MAIN CONTENT */}
      <main
        className={`
          relative
          flex-1
          min-w-0
          overflow-hidden
          transition-all
          duration-300

          pb-[calc(64px+env(safe-area-inset-bottom))]

          ${commentOpen ? 'md:mr-[24rem]' : ''}
        `}
      >
        {children}
      </main>

      {/* COMMENT PANEL */}
      <div className="shrink-0">
        <CommentPanel />
      </div>

      {/* CHAT PANEL */}
      <div className="shrink-0">
        <ChatPanel open={chatOpen} onClose={() => {}} />
      </div>
    </div>
  );
}
