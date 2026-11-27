"use client";

import { useState } from "react";
import { ArrowUp, Sparkles, Plus, Search, PanelLeft, Command, ChevronDown, MessageSquare, Image as ImageIcon, FlaskConical, FileText, Globe2, LayoutGrid, Settings2, Zap, AudioLines, Paperclip, SlidersHorizontal } from "lucide-react";

const tools = [
  { icon: FlaskConical, title: "Deep research", detail: "Explore a topic with AI-assisted research" },
  { icon: FileText, title: "Document intelligence", detail: "Summarise and analyse your files" },
  { icon: ImageIcon, title: "Image studio", detail: "Create visuals from a text prompt" },
  { icon: Globe2, title: "Build a website", detail: "Turn an idea into a web experience" }
];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("Auto");
  const [notice, setNotice] = useState("Connect an AI provider to start your first conversation.");
  const submit = () => {
    if (!prompt.trim()) return;
    setNotice("Your prompt is ready. AI provider orchestration is the next integration milestone.");
  };

  return <main className="flex min-h-screen">
    <aside className="hidden w-[248px] shrink-0 flex-col border-r border-white/[.07] bg-[#0c0f18]/90 p-4 md:flex">
      <div className="mb-8 flex items-center gap-3 px-2 pt-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300"><Sparkles size={19}/></div>
        <div><div className="text-[17px] font-semibold tracking-tight">nexa<span className="text-violet-300">.</span>ai</div><div className="text-[10px] tracking-[.2em] text-slate-500">INTELLIGENCE, UNIFIED</div></div>
      </div>
      <button className="mb-6 flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-3 py-3 text-sm font-semibold text-white shadow-glow hover:bg-violet-400"><Plus size={17}/> New conversation</button>
      <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[.18em] text-slate-500">Workspace</p>
      {[[MessageSquare,"Chats"],[LayoutGrid,"Model arena"],[ImageIcon,"Image studio"],[FlaskConical,"Deep research"],[FileText,"Documents"]].map(([Icon,label]: any) =>
        <button key={label} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] ${label === "Chats" ? "bg-white/[.07] text-white" : "text-slate-400 hover:bg-white/[.04] hover:text-white"}`}><Icon size={16}/>{label}</button>)}
      <div className="mt-auto space-y-1 border-t border-white/[.07] pt-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 hover:bg-white/[.04]"><Settings2 size={16}/> Settings</button>
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-white/[.04] p-3"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-indigo-600 text-xs font-bold">N</div><div><div className="text-xs font-medium">Your workspace</div><div className="text-[10px] text-slate-500">Development environment</div></div><ChevronDown className="ml-auto text-slate-500" size={14}/></div>
      </div>
    </aside>
    <section className="flex min-h-screen min-w-0 flex-1 flex-col">
      <header className="flex h-[68px] items-center justify-between border-b border-white/[.07] px-5 md:px-8">
        <div className="flex items-center gap-3 text-sm text-slate-400"><PanelLeft size={17} className="md:hidden"/><span className="hidden md:inline">Workspace</span><span className="text-slate-700">/</span><span className="text-slate-200">New chat</span></div>
        <div className="flex items-center gap-2"><span className="hidden rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-[11px] text-violet-200 sm:inline-flex"><Zap size={12} className="mr-1.5"/> Multi-model workspace</span><button aria-label="Search" className="rounded-lg p-2 text-slate-400 hover:bg-white/[.06]"><Search size={17}/></button><div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[.06] text-xs">N</div></div>
      </header>
      <div className="mx-auto flex w-full max-w-[900px] flex-1 flex-col items-center justify-center px-5 pb-16 pt-12">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-200 shadow-glow"><Sparkles size={26}/></div>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.25em] text-violet-300">Welcome to Nexa AI</p>
        <h1 className="max-w-2xl text-center text-3xl font-semibold leading-tight tracking-[-.04em] sm:text-5xl">One workspace.<br/><span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-sky-200 bg-clip-text text-transparent">Every intelligence.</span></h1>
        <p className="mt-5 max-w-lg text-center text-sm leading-6 text-slate-400 sm:text-base">Think, create and solve with leading AI models — all from one beautifully connected workspace.</p>
        <div className="mt-10 w-full rounded-2xl border border-white/[.12] bg-[#111521]/90 p-3 shadow-2xl shadow-black/30 focus-within:border-violet-400/40">
          <textarea value={prompt} onChange={e => setPrompt(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }} placeholder="Ask anything, explore an idea, or create something..." className="min-h-[92px] w-full resize-none bg-transparent px-2 py-2 text-sm leading-6 text-white outline-none placeholder:text-slate-500"/>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[.07] pt-3">
            <div className="flex items-center gap-1"><button className="rounded-lg p-2 text-slate-500 hover:bg-white/[.06] hover:text-slate-200" aria-label="Attach file"><Paperclip size={16}/></button><button className="flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs text-slate-400 hover:bg-white/[.06]"><SlidersHorizontal size={14}/> Tools</button><button onClick={() => setMode(mode === "Auto" ? "Compare" : "Auto")} className="rounded-lg border border-white/[.09] px-2.5 py-1.5 text-xs text-slate-300">{mode} <ChevronDown size={12} className="ml-1 inline"/></button></div>
            <div className="flex items-center gap-2"><button className="rounded-lg p-2 text-slate-500 hover:text-white" aria-label="Voice input"><AudioLines size={17}/></button><button onClick={submit} className="flex h-9 items-center gap-2 rounded-xl bg-violet-500 px-4 text-xs font-semibold text-white hover:bg-violet-400"><ArrowUp size={15}/> Send</button></div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-center text-[11px] text-slate-500"><Command size={12}/>{notice}</div>
        <div className="mt-12 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
          {tools.map(({icon: Icon,title,detail}) => <button key={title} onClick={() => setPrompt(title + ": ")} className="group flex items-center gap-4 rounded-xl border border-white/[.07] bg-white/[.025] p-4 text-left hover:border-violet-300/25 hover:bg-violet-300/[.05]"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[.05] text-slate-300 group-hover:text-violet-200"><Icon size={18}/></div><div><div className="text-sm font-medium text-slate-200">{title}</div><div className="mt-1 text-xs text-slate-500">{detail}</div></div><span className="ml-auto text-slate-600 group-hover:text-violet-300">→</span></button>)}
        </div>
        <p className="mt-10 text-[10px] text-slate-600">Nexa AI is in development · AI services will be enabled as integrations are completed</p>
      </div>
    </section>
  </main>;
}