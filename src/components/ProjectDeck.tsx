"use client";

import { ArrowUpRight, GitFork, X } from "lucide-react";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import TypedReveal from "./TypedReveal";

const projects = [
  {
    title: "AI 本地知识库助手",
    eyebrow: "LLM // RAG",
    desc: "基于开源模型与本地知识库构建的垂直领域小工具，重点解决长文本信息提取与碎片化资料检索的效率问题。",
    detail: "从资料切分、检索策略到提示词编排，围绕真实的信息整理场景构建一条可复用的本地工作流。",
    tags: ["Python", "RAG", "Prompt Engineering"],
    highlights: ["本地资料检索", "长文本提取", "可复用工作流"],
  },
  {
    title: "极简主义技术自留地",
    eyebrow: "WEB // NEXT.JS",
    desc: "从零构建的个人交互作品集，用实时探灯、液体场景和滚动叙事把工程能力转化为可玩的视觉体验。",
    detail: "这个站点本身就是一项实验：让 Next.js、Framer Motion、Matter.js、Three.js 和触摸交互共同服务于一个极简的视觉系统。",
    tags: ["Next.js", "WebGL", "Framer Motion", "Tailwind"],
    highlights: ["实时探灯", "响应式交互", "双页面系统"],
    source: "https://github.com/cf080725/my-portfolio",
  },
];

export default function ProjectDeck() {
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((project, index) => (
          <ScrollReveal key={project.title} delay={index * 0.1}>
            <button 
              type="button" 
              onClick={() => setSelected(project)} 
              className="group flex h-full min-h-[290px] w-full flex-col justify-between border-t border-white/15 pt-8 pb-6 px-1 text-left transition-all duration-400 ease-out hover:-translate-y-2 hover:border-white/40"
            >
              <span>
                <span className="mb-6 flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-white/40 group-hover:text-white/70 transition-colors">
                  <span>{String(index + 1).padStart(2, "0")} / CASE FILE</span>
                  <ArrowUpRight size={17} className="text-white/40 transition-transform duration-400 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                </span>
                <span className="mb-3 block font-mono text-[10px] tracking-[0.22em] text-white/45">{project.eyebrow}</span>
                <span className="block text-xl font-medium tracking-wide text-white transition-colors duration-400 group-hover:text-white sm:text-2xl">
                  <TypedReveal text={project.title} delay={100} speed={35} cursorClassName="text-white/60" />
                </span>
                <span className="mt-4 block text-sm font-light leading-relaxed text-white/55 transition-colors duration-400 group-hover:text-white/80 md:text-base">
                  {project.desc}
                </span>
              </span>
              <span className="mt-8 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="border border-white/10 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-white/45 group-hover:border-white/20 group-hover:text-white/70 transition-colors">
                    {tag}
                  </span>
                ))}
              </span>
            </button>
          </ScrollReveal>
        ))}
      </div>

      <div className={`fixed inset-0 z-[240] transition-opacity duration-300 ${selected ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}>
        <button type="button" aria-label="Close project details" onClick={() => setSelected(null)} className="absolute inset-0 h-full w-full bg-black/75 backdrop-blur-sm" />
        <aside className={`absolute right-0 top-0 flex h-full w-full max-w-xl flex-col border-l border-white/15 bg-[#070707] p-6 transition-transform duration-500 sm:p-10 ${selected ? "translate-x-0" : "translate-x-full"}`} role="dialog" aria-modal="true" aria-label="Project details">
          {selected && <>
            <div className="flex items-start justify-between border-b border-white/10 pb-6">
              <div><div className="font-mono text-[10px] tracking-[0.28em] text-white/35">PROJECT CASE FILE</div><h3 className="mt-4 max-w-[18ch] text-3xl font-light leading-tight tracking-tight text-white">{selected.title}</h3></div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close project details" className="text-white/55 hover:text-white"><X size={20} strokeWidth={1.5} /></button>
            </div>
            <div className="flex-1 overflow-y-auto py-8">
              <p className="text-base font-light leading-relaxed text-white/70">{selected.detail}</p>
              <div className="mt-10 border-y border-white/10 py-6">
                <div className="font-mono text-[10px] tracking-[0.25em] text-white/35">HIGHLIGHTS</div>
                <div className="mt-5 flex flex-col gap-3">{selected.highlights.map((item, index) => <div key={item} className="flex items-center gap-4 font-mono text-xs tracking-[0.15em] text-white/65"><span className="text-white/25">0{index + 1}</span>{item}</div>)}</div>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">{selected.tags.map((tag) => <span key={tag} className="border border-white/15 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white/55">{tag}</span>)}</div>
            </div>
            <div className="border-t border-white/10 pt-6">
              {selected.source ? <a href={selected.source} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 border border-white/30 px-4 py-3 font-mono text-[10px] tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black"><GitFork size={14} strokeWidth={1.5} />VIEW SOURCE</a> : <span className="border border-white/10 px-4 py-3 font-mono text-[10px] tracking-[0.2em] text-white/35">CASE STUDY IN PROGRESS</span>}
            </div>
          </>}
        </aside>
      </div>
    </>
  );
}
