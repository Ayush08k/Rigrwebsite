"use client";

import React, { useState } from "react";
import { INITIAL_COMMUNITY_POSTS, CommunityPost } from "@/lib/mockStore";
import { moderateContent } from "@/lib/validators";
import {
  MessageSquare,
  Mic,
  MicOff,
  Send,
  ThumbsUp,
  CheckCircle2,
  ShieldAlert,
  Hash,
  Sparkles,
  CornerDownRight,
  Shield,
  HelpCircle
} from "lucide-react";

export default function CommunityTab() {
  const [activeRoom, setActiveRoom] = useState("breakdown-support");
  const [posts, setPosts] = useState<CommunityPost[]>(INITIAL_COMMUNITY_POSTS);

  // New Post State
  const [newPostText, setNewPostText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [moderationWarning, setModerationWarning] = useState<string>("");

  // Reply state
  const [replyingToPostId, setReplyingToPostId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");

  const rooms = [
    { id: "breakdown-support", name: "Breakdown Support & Fixes", icon: "🛠️", badge: "Daily Expert Thread" },
    { id: "general", name: "General Infrastructure", icon: "🌐", badge: "Open" },
    { id: "excavator-tech", name: "Excavator & Hydraulics", icon: "🚜", badge: "Technical" },
    { id: "delhi-ncr", name: "Delhi NCR Operations", icon: "📍", badge: "Local Alerts" },
  ];

  // Speech-to-Text Toggle
  const toggleVoiceRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Voice dictation simulation (Hindi / English speech)
      setTimeout(() => {
        setNewPostText((prev) =>
          prev
            ? `${prev} Engine oil pressure drops after continuous excavation in high temperature.`
            : "JCB 3DX transmission slipping in 2nd gear when pushing heavy load. Any quick fix?"
        );
        setIsRecording(false);
      }, 2500);
    } else {
      setIsRecording(false);
    }
  };

  // Submit New Thread
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    // AI Moderation Guard Rail
    const result = moderateContent(newPostText);
    if (!result.allowed) {
      setModerationWarning(result.reason || "Content flagged by RIGR AI Moderation filter.");
      return;
    }

    setModerationWarning("");
    const newPost: CommunityPost = {
      id: `post_${Date.now()}`,
      roomId: activeRoom,
      authorAlias: "Granite Crusher", // Current owner's alias
      isOP: true,
      content: newPostText,
      timestamp: "Just now",
      upvotes: 1,
      replies: [],
    };

    setPosts([newPost, ...posts]);
    setNewPostText("");
  };

  // Submit Reply
  const handleSendReply = (parentId: string) => {
    if (!replyText.trim()) return;

    const result = moderateContent(replyText);
    if (!result.allowed) {
      setModerationWarning(result.reason || "Content flagged by RIGR AI Moderation filter.");
      return;
    }

    setModerationWarning("");
    const newReply: CommunityPost = {
      id: `rep_${Date.now()}`,
      roomId: activeRoom,
      authorAlias: "Granite Crusher",
      content: replyText,
      timestamp: "Just now",
      upvotes: 0,
    };

    setPosts(prev =>
      prev.map(p => {
        if (p.id === parentId) {
          return {
            ...p,
            replies: [...(p.replies || []), newReply]
          };
        }
        return p;
      })
    );

    setReplyingToPostId(null);
    setReplyText("");
  };

  const filteredPosts = posts.filter(p => p.roomId === activeRoom);

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">
            Tab 2 · Peer Forum
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            Anonymous Owner Community
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Real peer advice from machinery owners under protected aliases. Strict AI moderation prevents contact sharing or pricing collusion.
          </p>
        </div>

        {/* Expert Thread Indicator */}
        <div className="glass-panel px-4 py-2.5 rounded-2xl border border-[#c5a880]/30 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#c5a880]/20 flex items-center justify-center text-[#c5a880]">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-bold text-white block">Daily Ask an Expert</span>
            <span className="text-[10px] text-neutral-400">RIGR Senior Technicians on call</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Room Selector */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-panel p-4 rounded-3xl border border-white/[0.08] space-y-2">
            <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider px-3 block mb-2">
              Community Rooms
            </span>

            {rooms.map((room) => {
              const isActive = activeRoom === room.id;
              return (
                <button
                  key={room.id}
                  onClick={() => setActiveRoom(room.id)}
                  className={`w-full text-left p-3 rounded-2xl transition-all flex items-center justify-between ${
                    isActive
                      ? "bg-white text-[#0c0d0f] font-semibold shadow-md"
                      : "hover:bg-white/5 text-neutral-300"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{room.icon}</span>
                    <span className="text-xs">{room.name}</span>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                    isActive ? "bg-black/10 text-[#0c0d0f]" : "bg-white/5 text-neutral-400"
                  }`}>
                    {room.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* AI Moderation Reminder Box */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-xs text-neutral-400 space-y-2">
            <div className="flex items-center gap-2 text-[#c5a880] font-semibold">
              <Shield className="w-4 h-4" />
              <span>Community Ground Rules</span>
            </div>
            <ul className="space-y-1 text-[11px] list-disc list-inside text-neutral-500">
              <li>No phone numbers or WhatsApp contacts (masked or spelled).</li>
              <li>No machine hire rates or pricing negotiations.</li>
              <li>Only official rigr.in links allowed.</li>
              <li>Identity stays protected under your alias: <strong>Granite Crusher</strong>.</li>
            </ul>
          </div>
        </div>

        {/* Right Side: Threads & Discussion Stream */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Post Creation Box */}
          <div className="glass-panel p-5 rounded-3xl border border-white/[0.08] shadow-lg">
            <form onSubmit={handleCreatePost} className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-neutral-400 font-medium">
                  Posting in <strong className="text-white capitalize">{activeRoom.replace("-", " ")}</strong>
                </span>
                <span className="text-[10px] text-[#c5a880] font-semibold">
                  Posting as: Granite Crusher
                </span>
              </div>

              <textarea
                rows={3}
                value={newPostText}
                onChange={(e) => {
                  setNewPostText(e.target.value);
                  if (moderationWarning) setModerationWarning("");
                }}
                placeholder="Ask technical question, share maintenance tips, or report local road permits... (Max 500 characters)"
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-3.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
              />

              {/* Moderation Alert Notice */}
              {moderationWarning && (
                <div className="flex items-center gap-2 text-rose-400 text-xs p-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{moderationWarning}</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                {/* Voice-to-Text Button */}
                <button
                  type="button"
                  onClick={toggleVoiceRecording}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-all ${
                    isRecording
                      ? "bg-rose-500/20 text-rose-300 border border-rose-500/30 animate-pulse"
                      : "bg-white/5 text-neutral-400 hover:text-white border border-white/10"
                  }`}
                >
                  {isRecording ? <MicOff className="w-3.5 h-3.5 text-rose-400" /> : <Mic className="w-3.5 h-3.5" />}
                  <span>{isRecording ? "Listening (Hindi/Eng)..." : "Voice to Text"}</span>
                </button>

                <button
                  type="submit"
                  disabled={!newPostText.trim()}
                  className="bg-white disabled:opacity-40 text-[#0c0d0f] font-bold text-xs px-5 py-2 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-2 shadow-sm"
                >
                  <span>Post Thread</span>
                  <Send className="w-3 h-3" />
                </button>
              </div>
            </form>
          </div>

          {/* Posts Stream */}
          <div className="space-y-4">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-12 glass-panel rounded-3xl border border-white/[0.06] text-neutral-400 text-xs">
                No discussions in this room yet. Be the first to start a thread!
              </div>
            ) : (
              filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="glass-panel p-5 rounded-3xl border border-white/[0.08] space-y-4"
                >
                  {/* Post Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#c5a880] to-[#8d7554] flex items-center justify-center text-[#0c0d0f] font-bold text-xs">
                        {post.authorAlias.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white">{post.authorAlias}</span>
                          {post.isOP && (
                            <span className="text-[9px] bg-white/10 text-neutral-300 px-1.5 py-0.5 rounded font-mono">
                              OP
                            </span>
                          )}
                          {post.isRIGRStaff && (
                            <span className="text-[10px] bg-[#c5a880]/20 text-[#c5a880] border border-[#c5a880]/30 px-2 py-0.5 rounded-full font-semibold">
                              RIGR Expert
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-neutral-500">{post.timestamp}</span>
                      </div>
                    </div>

                    {post.isSolved && (
                      <span className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full flex items-center gap-1 font-medium">
                        <CheckCircle2 className="w-3 h-3" />
                        Fix Verified
                      </span>
                    )}
                  </div>

                  {/* Post Body */}
                  <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-light">
                    {post.content}
                  </p>

                  {/* Actions Row */}
                  <div className="flex items-center gap-4 pt-2 border-t border-white/[0.06] text-xs text-neutral-400">
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{post.upvotes} Helpful</span>
                    </button>

                    <button
                      onClick={() => setReplyingToPostId(replyingToPostId === post.id ? null : post.id)}
                      className="flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{post.replies?.length || 0} Replies</span>
                    </button>
                  </div>

                  {/* Nested Replies Stream (Reddit-Style) */}
                  {post.replies && post.replies.length > 0 && (
                    <div className="pl-4 sm:pl-6 border-l-2 border-white/10 space-y-3 mt-3">
                      {post.replies.map((rep) => (
                        <div key={rep.id} className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-white">{rep.authorAlias}</span>
                              {rep.isRIGRStaff && (
                                <span className="text-[9px] bg-[#c5a880]/20 text-[#c5a880] border border-[#c5a880]/30 px-2 py-0.5 rounded-full font-semibold">
                                  RIGR Expert
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-neutral-500">{rep.timestamp}</span>
                          </div>
                          <p className="text-xs text-neutral-300 leading-relaxed">
                            {rep.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply Input Box */}
                  {replyingToPostId === post.id && (
                    <div className="pt-2 flex gap-2">
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder={`Reply to @${post.authorAlias}...`}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                      />
                      <button
                        onClick={() => handleSendReply(post.id)}
                        className="bg-white text-[#0c0d0f] font-bold text-xs px-4 py-2 rounded-xl hover:bg-neutral-200 transition-all shrink-0"
                      >
                        Reply
                      </button>
                    </div>
                  )}

                </div>
              ))
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
