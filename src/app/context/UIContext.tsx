"use client";

import React, { createContext, useContext, useState } from 'react';

type UIContextValue = {
  commentOpen: boolean;
  setCommentOpen: (v: boolean) => void;
  toggleComments: () => void;
};

const UIContext = createContext<UIContextValue | undefined>(undefined);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [commentOpen, setCommentOpen] = useState(false);

  const value: UIContextValue = {
    commentOpen,
    setCommentOpen,
    toggleComments: () => setCommentOpen((s) => !s),
  };

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
}
