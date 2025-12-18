import React, { useState, useRef, useEffect } from "react";

type Msg = { id: string; text: string; fromMe?: boolean; time?: string };

export default function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Msg[]>([
    { id: "1", text: "Xin chào! Có thể giúp gì cho bạn?", fromMe: false, time: "09:00" },
    { id: "2", text: "Mình muốn hỏi về bài thơ mới.", fromMe: true, time: "09:01" }
  ]);
  const [text, setText] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const send = () => {
    if (!text.trim()) return;
    setMessages((s) => [...s, { id: Date.now().toString(), text: text.trim(), fromMe: true, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
    setText("");
  };

  return (
    <div className={`h-full bg-white text-black shadow-xl transition-all overflow-hidden ${open ? 'w-full md:w-96' : 'w-0 md:w-0'}`}>
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between px-4 py-3 border-b">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-slate-200 flex items-center justify-center">TT</div>
            <div>
              <div className="font-medium">Tin nhắn</div>
              <div className="text-xs text-slate-500">Trò chuyện gần đây</div>
            </div>
          </div>
          <div>
            <button onClick={onClose} className="p-2 rounded-md hover:bg-slate-100">
              Đóng
            </button>
          </div>
        </header>

        <div ref={listRef} className="flex-1 overflow-auto px-4 py-3 space-y-3 bg-slate-50">
          {messages.map((m) => (
            <div key={m.id} className={`max-w-[80%] ${m.fromMe ? "ml-auto text-right" : "mr-auto text-left"}`}>
              <div className={`${m.fromMe ? "bg-indigo-600 text-white" : "bg-white text-black border"} inline-block px-3 py-2 rounded-lg`}>{m.text}</div>
              <div className="text-[11px] text-slate-400 mt-1">{m.time}</div>
            </div>
          ))}
        </div>

        <div className="px-3 py-2 border-t bg-white">
          <div className="flex gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
              placeholder="Nhập tin nhắn..."
              className="flex-1 rounded-md border px-3 py-2 focus:outline-none focus:ring"
            />
            <button onClick={send} className="bg-indigo-600 text-white px-4 py-2 rounded-md">Gửi</button>
          </div>
        </div>
      </div>
    </div>
  );
}
