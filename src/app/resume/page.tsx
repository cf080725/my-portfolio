"use client";

import Scene from '@/components/Scene';
import ScrollReveal from '@/components/ScrollReveal';
import HorizontalScrollSection from '@/components/HorizontalScrollSection';
import GlobalAxisLine from '@/components/GlobalAxisLine';
import InteractiveImage from "@/components/InteractiveImage";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import Link from 'next/link';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { hasEnteredFromHome } from '@/lib/store';
import CyberContact from '@/components/CyberContact';
import TypedReveal from '@/components/TypedReveal';
import ResumeAIAssistant from '@/components/ResumeAIAssistant';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    if (!hasEnteredFromHome) {
      router.replace('/');
    }
  }, [router]);

  return (
    <main className="min-h-screen bg-transparent text-white selection:bg-white/20 overflow-hidden relative">
      
      {/* Back to Interactive Home Button */}
      <Link 
        href="/"
        className="fixed top-4 left-4 md:top-8 md:left-8 z-50 flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 rounded-full border border-white/20 bg-black/40 backdrop-blur-md text-white/80 font-mono text-[10px] md:text-sm tracking-widest hover:bg-white hover:text-black hover:scale-105 transition-all duration-300"
      >
        <ArrowLeft size={14} className="md:w-[16px] md:h-[16px]" />
        BACK TO PHYSICS HOME
      </Link>
      
      
      {/* 3D Liquid Interactive Background (Now rendered globally in layout.tsx) */}

      {/* Global Axis Line with Shooting Star */}
      <GlobalAxisLine />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-[90vh] px-12 md:px-32 relative perspective-[1200px]">
        <ScrollReveal delay={0.2} className="relative z-10 w-full flex justify-center mt-20">
          <div className="relative group hoverable cursor-default flex flex-col items-center">
            
            {/* 3D Extruded Text - Original Layout */}
            <h1 
              className="text-[clamp(3.5rem,14vw,15rem)] font-black leading-[0.8] tracking-tighter flex flex-col items-center transition-transform duration-700 hover:scale-105"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Solid text with 3D extrusion shadow */}
              <span 
                className="text-white/90"
                style={{
                  textShadow: "0px 1px 0px #444, 0px 2px 0px #333, 0px 3px 0px #222, 0px 4px 0px #111, 0px 5px 10px rgba(0,0,0,0.8)",
                  transform: "translateZ(20px)"
                }}
              >
                虚怀若谷
              </span>
              {/* Hollow text with glowing 3D layers */}
              <span 
                className="text-transparent ml-12 relative"
                style={{ 
                  WebkitTextStroke: "2px rgba(255, 255, 255, 0.4)",
                  textShadow: "-2px -2px 0px rgba(255,255,255,0.05), 4px 4px 0px rgba(0,0,0,0.5)",
                  transform: "translateZ(40px)"
                }}
              >
                格物致知
              </span>
            </h1>
            
            {/* Real Name */}
            <div className="mt-12 mb-4 flex items-center gap-4">
              <div className="w-12 h-[1px] bg-white/30"></div>
              <h2 className="text-2xl tracking-[0.4em] font-light text-white/90">程福 <span className="text-white/40 text-sm ml-2 tracking-widest">/ CHENGFU</span></h2>
              <div className="w-12 h-[1px] bg-white/30"></div>
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.4} className="mt-4 relative z-10" style={{ transform: "translateZ(10px)" }}>
          <p className="text-white/50 text-lg tracking-[0.4em] font-light">
            “ 少说空话 · 用作品说话 ”
          </p>
        </ScrollReveal>
      </section>

      {/* 01. Profile */}
      <section className="flex px-12 md:px-32 py-32 relative">
        <div className="w-1/4 hidden md:block relative">
          <div className="pr-10 sticky top-[40vh] text-right text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">01</span>
            Profile
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <div className="md:hidden text-white/40 text-xs tracking-[4px] uppercase mb-8 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-white/20"></span> 01 / PROFILE
          </div>
          <ScrollReveal>
            <div className="glass-panel p-12 rounded-lg interactive hoverable flex flex-col gap-10 items-start">
              <div>
                <p className="text-white/80 text-lg font-light leading-relaxed mb-8">
                  我是一名游走在代码与影像之间的创作者。<br /><br />
                  性格慢热，却因此拥有了极致专注与抗噪的能力。无论是沉浸在终端敲击 Python 脚本，还是在非线性剪辑时间线上死磕每一帧画面，我始终致力于一件事：将冰冷枯燥的底层逻辑，转化为极具人文温度的视觉与交互体验。
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    "SYS // PYTHON · NODE.JS", 
                    "AI // PROMPT ENG · LLM", 
                    "VISION // PHOTOGRAPHY · KDENLIVE", 
                    "DESIGN // MOTION · UI/UX", 
                    "CORE // MINIMALISM · LOGIC"
                  ].map((tag) => (
                    <div key={tag} className="inline-flex items-center px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:border-white/30 transition-all duration-300 group">
                      <span className="text-[10px] text-white/60 tracking-[0.2em] font-mono mt-[1px] group-hover:text-white/90 transition-colors">
                        {tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 02. Services (Pinned Horizontal Scroll) */}
      <HorizontalScrollSection />

      {/* 03. Experience */}
      <section className="flex px-12 md:px-32 py-32 relative">
        <div className="w-1/4 hidden md:block relative">
          <div className="pr-10 sticky top-[40vh] text-right text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">03</span>
            Experience
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <div className="md:hidden text-white/40 text-xs tracking-[4px] uppercase mb-8 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-white/20"></span> 03 / EXPERIENCE
          </div>
          <ScrollReveal>
            <div className="relative">
              {/* Glowing vertical line */}
              <div className="absolute left-[7px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-orange-500/50 via-purple-500/50 to-blue-500/50 blur-[2px]"></div>
              <div className="absolute left-[7px] top-0 bottom-0 w-[2px] bg-white/20"></div>

              <div className="space-y-16 ml-2 pl-12 relative">
                {[
                  { 
                    date: "2026.09 - 至今", 
                    title: "探索 AI 工作流引擎", 
                    desc: "受够了重复造轮子，开始尝试把开源大模型接入本地业务。日常写写 Python 脚本，折腾 RAG 和自动化工作流，主要为了帮自己解决真实场景里的效率痛点。",
                    tags: ["DEV // PYTHON · API", "AI // RAG · WORKFLOW"]
                  },
                  { 
                    date: "2026.08", 
                    title: "独立影像与开源剪辑流", 
                    desc: "参与过多次活动的纪录片摄制。抛弃了臃肿的商业软件，我更偏爱在 Kdenlive 的时间线上死磕。享受那种掌控底层轨道、用开源工具把毫无逻辑的碎镜头剪出独特颗粒感的过程。",
                    tags: ["MEDIA // KDENLIVE", "FOSS // OPEN SOURCE"]
                  },
                  { 
                    date: "2026.07", 
                    title: "视觉排版与演示设计", 
                    desc: "平时习惯用 Keynote 和 PPT 梳理思路，也帮团队做过一些汇报材料的视觉化设计。比起堆砌酷炫的特效，我更在意信息传递的清晰度，偶尔也会为转场动画调一调贝塞尔曲线，只为让复杂的逻辑变得更直观易懂。",
                    tags: ["DESIGN // KEYNOTE", "MOTION // UI/UX"]
                  },
                  { 
                    date: "2026.07", 
                    title: "通信工程 (Undergrad)", 
                    desc: "在校主修通信工程。每天和底层协议、数据结构打交道确实很枯燥，但这套硬核的底层逻辑，反而给了我快速上手学习任何新技术的底气。",
                    tags: ["CS // C++ · DATA STRUCT", "SYS // NETWORK PROTOCOL"]
                  }
                ].map((exp, i) => (
                  <div key={i} className="relative group hoverable">
                    {/* Glowing Node */}
                    <div className="absolute -left-[54px] top-1.5 w-4 h-4 bg-black border border-white/30 rounded-full group-hover:border-orange-400 group-hover:bg-orange-500/20 transition-all duration-500 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white/50 rounded-full group-hover:bg-orange-400 group-hover:shadow-[0_0_10px_#f97316] transition-all"></div>
                    </div>
                    
                    {/* Content */}
                    <div className="glass-panel p-8 rounded-lg group-hover:bg-white/5 group-hover:border-white/20 transition-all duration-500 relative overflow-hidden">
                      {/* Subtle hover gradient inside card */}
                      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/0 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                      
                      <span className="text-xs tracking-[0.2em] text-orange-400/80 mb-3 block font-mono">{exp.date}</span>
                      <h4 className="text-2xl font-medium text-white mb-4 tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-orange-200 transition-all">
                        <TypedReveal text={exp.title} delay={100} speed={40} cursorClassName="text-orange-400" />
                      </h4>
                      <p className="text-white/60 font-light leading-relaxed relative z-10 mb-6">
                        <TypedReveal text={exp.desc} delay={300} speed={15} cursorClassName="text-white/40" />
                      </p>
                      
                      <div className="flex flex-wrap gap-2 relative z-10">
                        {exp.tags.map(tag => (
                          <div key={tag} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:border-orange-500/30 transition-all duration-300 group/tag">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]"></div>
                            <span className="text-[10px] text-white/50 tracking-[0.2em] font-mono mt-[1px] group-hover/tag:text-orange-200/90 transition-colors">
                              {tag}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 04. Projects */}
      <section className="flex px-12 md:px-32 py-32 relative">
        <div className="w-1/4 hidden md:block relative">
          <div className="pr-10 sticky top-[40vh] text-right text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">04</span>
            Projects
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <div className="md:hidden text-white/40 text-xs tracking-[4px] uppercase mb-8 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-white/20"></span> 04 / PROJECTS
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { 
                title: "AI 本地知识库助手", 
                desc: "基于开源模型与本地知识库构建的垂直领域小工具，重点解决长文本信息提取与碎片化资料检索的效率问题。",
                tags: ["LLM // RAG", "CODE // PYTHON"] 
              },
              { 
                title: "极简主义技术自留地", 
                desc: "受够了平台臃肿的广告，于是从零手搓了这个完全由自己掌控的代码空间，极致追求页面加载速度与沉浸式的阅读体验。",
                tags: ["WEB // NEXT.JS", "STYLE // TAILWIND"]
              }
            ].map((proj, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="glass-panel p-10 rounded-lg interactive hoverable group flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-2xl font-medium text-white mb-4 group-hover:text-blue-200 transition-colors">
                      <TypedReveal text={proj.title} delay={100} speed={40} cursorClassName="text-blue-400" />
                    </h3>
                    <p className="text-white/60 font-light leading-relaxed mb-6">
                      <TypedReveal text={proj.desc} delay={300} speed={15} cursorClassName="text-white/40" />
                    </p>
                  </div>
                  <div className="mt-8 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="text-white" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Honors */}
      <section className="flex px-12 md:px-32 py-32 relative">
        <div className="w-1/4 hidden md:block relative">
          <div className="pr-10 sticky top-[40vh] text-right text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">05</span>
            Honors
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <div className="md:hidden text-white/40 text-xs tracking-[4px] uppercase mb-8 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-white/20"></span> 05 / HONORS
          </div>
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="glass-panel p-8 rounded-lg text-center hoverable">
                <div className="text-4xl mb-4">📜</div>
                <div className="text-white font-medium">AI应用开发基础证书</div>
              </div>
              <div className="glass-panel p-8 rounded-lg text-center hoverable">
                <div className="text-4xl mb-4">🏅</div>
                <div className="text-white font-medium">PPT设计比赛 优秀奖</div>
              </div>
            </div>
            
            <h3 className="text-white/80 font-light tracking-widest text-sm mb-8 text-center md:text-left h-[40px]">
              <TypedReveal text="“ 这些绝非终点，而是我向外探索未知领域的沿途风景。”" delay={200} speed={30} />
              <span className="block mt-2 text-xs text-white/40">CERTIFICATE GALLERY</span>
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <InteractiveImage 
                  key={num}
                  layoutId={`cert-${num}`}
                  src={`/${num}.png`} 
                  alt={`Certificate ${num}`} 
                />
              ))}
              {/* the 8th image is a jpg */}
              <InteractiveImage 
                layoutId="cert-8"
                src={`/8.jpg`} 
                alt={`Certificate 8`} 
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 06. Contact */}
      <section className="flex px-12 md:px-32 py-32 relative">
        <div className="w-1/4 hidden md:block relative">
          <div className="pr-10 sticky top-[40vh] text-right text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">06</span>
            Contact
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <div className="md:hidden text-white/40 text-xs tracking-[4px] uppercase mb-8 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-white/20"></span> 06 / CONTACT
          </div>
          <CyberContact />
        </div>
      </section>

      {/* Floating AI Assistant */}
      <ResumeAIAssistant />
    </main>
  );
}
