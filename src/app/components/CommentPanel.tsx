"use client";

import React, { useState } from 'react';
import { useUI } from '../context/UIContext';

type Comment = {
  id: string;
  author: string;
  text: string;
  time: string;
  replies?: Comment[];
};

export default function CommentPanel() {
  const { commentOpen, toggleComments } = useUI();
  const [comments, setComments] = useState<Comment[]>([
    { id: 'c1', author: 'Aoi', text: 'Bài thơ tuyệt quá!', time: '09:12', replies: [{ id: 'r1', author: 'B', text: 'Đồng ý!', time: '09:15' }] },
    { id: 'c2', author: 'Hana', text: 'Mình thích đoạn cuối.', time: '10:01' },
  ]);
  const [newText, setNewText] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const addComment = () => {
    if (!newText.trim()) return;
    setComments((s) => [...s, { id: String(Date.now()), author: 'Bạn', text: newText.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setNewText('');
  };

  const addReply = (parentId: string) => {
    if (!replyText.trim()) return;
    setComments((s) => s.map((c) => c.id === parentId ? { ...c, replies: [...(c.replies || []), { id: String(Date.now()), author: 'Bạn', text: replyText.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }] } : c));
    setReplyingTo(null);
    setReplyText('');
  };

  return (
    <div className={`bg-white text-black shadow-xl transition-all ${commentOpen ? 'w-full md:w-96 translate-y-0' : 'w-0 md:w-0 translate-y-full md:translate-y-0'} ${commentOpen ? 'fixed bottom-0 md:static' : 'static'}`}>
      <div className="flex flex-col h-full md:h-screen">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div className="font-medium">Bình luận</div>
          <div className="flex items-center gap-2">
            <button onClick={toggleComments} className="p-2 rounded hover:bg-slate-100">Đóng</button>
          </div>
        </div>

        <div className="flex-1 overflow-auto px-4 py-3 space-y-4 bg-slate-50">
          {comments.map((c) => (
            <div key={c.id} className="space-y-2">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center">{c.author[0]}</div>
                <div className="flex-1">
                  <div className="font-medium">{c.author} <span className="text-xs text-slate-500">{c.time}</span></div>
                  <div className="mt-1">{c.text}</div>
                  <div className="mt-2 flex items-center gap-4 text-sm text-slate-500">
                    <button onClick={() => setReplyingTo(c.id)} className="hover:underline">Reply</button>
                  </div>

                  {c.replies && c.replies.length > 0 && (
                    <div className="mt-3 ml-6 space-y-2">
                      {c.replies.map((r) => (
                        <div key={r.id} className="bg-white border rounded p-2">
                          <div className="text-sm"><span className="font-medium">{r.author}</span> <span className="text-xs text-slate-400">{r.time}</span></div>
                          <div className="mt-1 text-sm">{r.text}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {replyingTo === c.id && (
                    <div className="mt-2 ml-6 flex gap-2">
                      <input value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="Viết trả lời..." className="flex-1 rounded border px-3 py-2" />
                      <button onClick={() => addReply(c.id)} className="bg-indigo-600 text-white px-3 py-2 rounded">Gửi</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="px-3 py-2 border-t bg-white">
          <div className="flex gap-2">
            <input value={newText} onChange={(e) => setNewText(e.target.value)} placeholder="Viết bình luận..." className="flex-1 rounded border px-3 py-2" />
            <button onClick={addComment} className="bg-indigo-600 text-white px-4 py-2 rounded">Gửi</button>
          </div>
        </div>
      </div>
    </div>
  );
}
