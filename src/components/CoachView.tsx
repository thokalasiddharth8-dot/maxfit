/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  Send, 
  Bot, 
  User, 
  Trash2, 
  Sparkles, 
  BrainCircuit, 
  Volume2, 
  Loader2,
  FileText
} from "lucide-react";
import { ChatMessage, UserProfile } from "../types";

interface CoachViewProps {
  user: UserProfile;
}

export default function CoachView({ user }: CoachViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Quick inquiry chips
  const quickQuestions = [
    "What is my optimal daily protein intake?",
    "Can you explain Progressive Overload?",
    "Recommend a quick chest/tricep finisher.",
    "Give me a hardcore motivational boost!",
    "How does my Endomorph body type affect fat loss?"
  ];

  // Load chat history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("maxfit_chat");
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      // Warm initial welcome message
      const welcome: ChatMessage = {
        id: "welcome",
        sender: "coach",
        text: `Hello ${user.name}! I am **MAXFIT Coach**, your elite AI fitness and nutrition advisor. \n\nI have fully synchronized with your profile (Goal: **${user.fitnessGoal}**, Body Type: **${user.bodyType}**). \n\nAsk me anything about compound mechanics, high-protein recipes, hypertrophy rep schemes, or dynamic fat burning schedules. Let's conquer your training goals together!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([welcome]);
      localStorage.setItem("maxfit_chat", JSON.stringify([welcome]));
    }
  }, [user.name, user.fitnessGoal, user.bodyType]);

  // Scroll to bottom
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      // Structure chat messages format for server.ts
      // Server expects a specific contents format. Let's map messages
      const formattedHistory = updated.map(m => {
        return {
          role: m.sender === "user" ? "user" : "model",
          parts: [{ text: m.text }]
        };
      });

      const response = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: formattedHistory })
      });

      const data = await response.json();

      const coachMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "coach",
        text: data.text || "I am processing your inquiry, please stand by...",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const finalMessages = [...updated, coachMsg];
      setMessages(finalMessages);
      localStorage.setItem("maxfit_chat", JSON.stringify(finalMessages));
    } catch (error) {
      console.error("Coach API communication failed:", error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "coach",
        text: "I experienced a minor communication sync issue. However, keep up the focus! Make sure your server is running and check your API keys.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    const welcome: ChatMessage = {
      id: "welcome",
      sender: "coach",
      text: `Chat logs restored. I am fully synchronized with your current biological settings. How can I guide you today, ${user.name}?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([welcome]);
    localStorage.setItem("maxfit_chat", JSON.stringify([welcome]));
  };

  // Custom text formatting parser for a mini markdown render
  const renderMessageText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      let content = line;
      
      // Bold rendering
      const boldRegex = /\*\*(.*?)\*\*/g;
      let elements: React.ReactNode[] = [];
      let lastIndex = 0;
      let match;
      
      while ((match = boldRegex.exec(content)) !== null) {
        if (match.index > lastIndex) {
          elements.push(content.substring(lastIndex, match.index));
        }
        elements.push(<strong key={match.index} className="text-orange-500 font-extrabold">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      
      if (lastIndex < content.length) {
        elements.push(content.substring(lastIndex));
      }

      const parsedLine = elements.length > 0 ? elements : content;

      // Unordered list bullet
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        return (
          <li key={idx} className="ml-4 list-disc text-zinc-300 text-xs md:text-sm mt-1">
            {typeof parsedLine === "string" ? parsedLine.replace(/^[\*\-]\s+/, "") : parsedLine}
          </li>
        );
      }

      // Ordered list bullet
      if (/^\d+\.\s+/.test(line.trim())) {
        return (
          <li key={idx} className="ml-4 list-decimal text-zinc-300 text-xs md:text-sm mt-1">
            {typeof parsedLine === "string" ? parsedLine.replace(/^\d+\.\s+/, "") : parsedLine}
          </li>
        );
      }

      // Standard paragraph line
      return (
        <p key={idx} className="text-xs md:text-sm leading-relaxed text-zinc-300 min-h-[1rem]">
          {parsedLine}
        </p>
      );
    });
  };

  return (
    <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-4 md:p-6 h-[calc(100vh-120px)] flex flex-col justify-between relative overflow-hidden font-sans">
      
      {/* Background blur accent */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-orange-500/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-zinc-900 pb-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 text-black p-2.5 rounded-xl shadow-lg shadow-orange-500/10">
            <BrainCircuit className="h-6 w-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-black tracking-tight text-white flex items-center gap-1.5">
              MAXFIT COACH <Sparkles className="h-4 w-4 text-orange-400" />
            </h3>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              Active Smart Synchronized
            </span>
          </div>
        </div>

        <button 
          onClick={clearChat}
          className="text-zinc-500 hover:text-rose-500 p-2 rounded-xl hover:bg-zinc-900/40 transition-all flex items-center gap-1.5 text-xs font-bold border border-transparent hover:border-zinc-800"
          title="Clear Logs"
        >
          <Trash2 className="h-4 w-4" />
          <span className="hidden sm:inline">Reset AI logs</span>
        </button>
      </div>

      {/* Messages Stream container */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 scrollbar-thin scrollbar-thumb-zinc-900 my-2">
        {messages.map((m) => (
          <div 
            key={m.id}
            className={`flex gap-3 max-w-[85%] md:max-w-[75%] ${
              m.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            }`}
          >
            {/* Avatar icon */}
            <div className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${
              m.sender === "user" ? "bg-zinc-800 text-white" : "bg-orange-500 text-black"
            }`}>
              {m.sender === "user" ? <User className="h-4.5 w-4.5" /> : <Bot className="h-4.5 w-4.5" />}
            </div>

            {/* Bubble body */}
            <div className={`p-4 rounded-2xl space-y-2 border shadow-sm ${
              m.sender === "user" 
                ? "bg-zinc-900 border-zinc-800 rounded-tr-none text-white" 
                : "bg-zinc-950 border-zinc-900 rounded-tl-none text-zinc-300"
            }`}>
              <div className="space-y-1.5">
                {renderMessageText(m.text)}
              </div>
              <span className="block text-[9px] text-zinc-500 font-bold text-right pt-1 uppercase tracking-wide">
                {m.timestamp}
              </span>
            </div>
          </div>
        ))}

        {/* Loading Bubble */}
        {loading && (
          <div className="flex gap-3 max-w-[75%]">
            <div className="h-8 w-8 rounded-xl bg-orange-500 text-black flex items-center justify-center shrink-0 animate-bounce">
              <Bot className="h-4.5 w-4.5" />
            </div>
            <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl rounded-tl-none text-zinc-500 flex items-center gap-2 text-xs font-bold">
              <Loader2 className="h-4.5 w-4.5 text-orange-500 animate-spin" />
              <span>MAXFIT Coach is analyzing mechanics...</span>
            </div>
          </div>
        )}

        <div ref={scrollRef} />
      </div>

      {/* Action tray for Quick selections */}
      {messages.length < 5 && !loading && (
        <div className="py-2 overflow-x-auto whitespace-nowrap shrink-0 flex gap-2 border-t border-zinc-900/60 scrollbar-none">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="bg-zinc-900 hover:bg-orange-500 hover:text-black border border-zinc-800 rounded-full px-4 py-2 text-xs font-bold text-zinc-300 transition-all select-none cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Form input bottom bar */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(input);
        }}
        className="flex gap-2 border-t border-zinc-900 pt-3.5 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Coach about hydration goals, squat mechanics, or custom meal planning..."
          className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl py-3 px-4 text-xs md:text-sm text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="bg-orange-500 hover:bg-orange-600 disabled:bg-zinc-900 disabled:text-zinc-600 text-black px-5 rounded-xl transition-all flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/10"
        >
          <Send className="h-4 w-4 stroke-[2.5]" />
        </button>
      </form>

    </div>
  );
}
