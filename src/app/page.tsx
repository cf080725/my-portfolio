"use client";

import Scene from '@/components/Scene';
import ScrollReveal from '@/components/ScrollReveal';
import HorizontalScrollSection from '@/components/HorizontalScrollSection';
import GlobalAxisLine from '@/components/GlobalAxisLine';
import InteractiveImage from "@/components/InteractiveImage";
import { ArrowUpRight } from "lucide-react";

import CyberContact from '@/components/CyberContact';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-white/20 overflow-hidden relative">
      
      {/* 3D Liquid Interactive Background */}
      <Scene />

      {/* Global Axis Line with Shooting Star */}
      <GlobalAxisLine />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-[90vh] px-12 md:px-32 relative perspective-[1200px]">
        <ScrollReveal delay={0.2} className="relative z-10 w-full flex justify-center">
          <div className="relative group hoverable cursor-default">
            {/* 3D Extruded Text */}
            <h1 
              className="text-[clamp(5rem,14vw,15rem)] font-black leading-[0.8] tracking-tighter flex flex-col items-center transition-transform duration-700 hover:scale-105"
              style={{
                transformStyle: "preserve-3d",
              }}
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
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.4} className="mt-16 relative z-10" style={{ transform: "translateZ(10px)" }}>
          <p className="text-white/50 text-xl tracking-[0.4em] font-light">
            “ 少说空话 · 用作品说话 ”
          </p>
        </ScrollReveal>
      </section>

      {/* 01. Profile */}
      <section className="flex px-12 md:px-32 py-32 relative">
        <div className="w-1/4 hidden md:block pr-10 text-right">
          <div className="sticky top-[40vh] text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">01</span>
            Profile
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <ScrollReveal>
            <div className="glass-panel p-12 rounded-lg interactive hoverable flex flex-col gap-10 items-start">
              <div>
                <p className="text-white/80 text-lg font-light leading-relaxed mb-8">
                  我是一名游走在代码与影像之间的创作者。<br /><br />
                  性格慢热，却因此拥有了极致专注与抗噪的能力。无论是沉浸在终端敲击 Python 脚本，还是在非线性剪辑时间线上死磕每一帧画面，我始终致力于一件事：将冰冷枯燥的底层逻辑，转化为极具人文温度的视觉与交互体验。
                </p>
                <div className="flex flex-wrap gap-3">
                  {["Prompt Engineering", "Visual Storytelling", "Python Automation", "Motion Design", "Minimalism"].map((tag) => (
                    <span key={tag} className="px-5 py-2 border border-white/10 rounded-full text-xs tracking-widest text-white/50 hover:text-white hover:border-white hover:bg-white/5 transition-all cursor-none">
                      {tag}
                    </span>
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
        <div className="w-1/4 hidden md:block pr-10 text-right">
          <div className="sticky top-[40vh] text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">03</span>
            Experience
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <ScrollReveal>
            <div className="relative">
              {/* Glowing vertical line */}
              <div className="absolute left-[7px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-orange-500/50 via-purple-500/50 to-blue-500/50 blur-[2px]"></div>
              <div className="absolute left-[7px] top-0 bottom-0 w-[2px] bg-white/20"></div>

              <div className="space-y-16 ml-2 pl-12 relative">
                {[
                  { date: "2023 - 至今", title: "独立孵化 AI 智能助手", desc: "从调用开源 LLM 接口到挂载本地知识库，不只是写代码，更是在构建一个懂业务逻辑的数字大脑，探索人机协作的边界。" },
                  { date: "2023", title: "影像创作与视觉叙事", desc: "曾负责大型活动宣传片的摄制。在机房挑灯夜战，死磕每一帧的转场与调色，在有限的素材里硬生生抠出了充满电影感的踩点大片。" },
                  { date: "2022", title: "高阶演示文档重构", desc: "将冗长枯燥的学术文字，重构为充满数据可视化与空间感的动态演示，用设计的力量拯救课堂抬头率。" },
                  { date: "2021", title: "通信工程 在读", desc: "主修程序设计与数据结构等通信工程硬核课程。底层基础决定上层建筑，这些理论支撑着我现在所有的折腾与创造。" }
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
                      <h4 className="text-2xl font-medium text-white mb-4 tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-orange-200 transition-all">{exp.title}</h4>
                      <p className="text-white/60 font-light leading-relaxed relative z-10">{exp.desc}</p>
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
        <div className="w-1/4 hidden md:block pr-10 text-right">
          <div className="sticky top-[40vh] text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">04</span>
            Projects
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "AI 智能问答小工具", desc: "调用开源模型，尝试接入本地知识库，解决特定场景下的资料检索问题。" },
              { title: "个人技术博客搭建", desc: "完全从零手搓的极简主义站点，用来记录日常折腾心得和代码片段。" }
            ].map((proj, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="glass-panel p-10 rounded-lg interactive hoverable group flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-2xl font-medium text-white mb-4 group-hover:text-blue-200 transition-colors">{proj.title}</h3>
                    <p className="text-white/60 font-light leading-relaxed">{proj.desc}</p>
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
        <div className="w-1/4 hidden md:block pr-10 text-right">
          <div className="sticky top-[40vh] text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">05</span>
            Honors
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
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
            
            <h3 className="text-white/80 font-light tracking-widest text-sm mb-8 text-center md:text-left">
              “ 这些绝非终点，而是我向外探索未知领域的沿途风景。”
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
        <div className="w-1/4 hidden md:block pr-10 text-right">
          <div className="sticky top-[40vh] text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">06</span>
            Contact
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <CyberContact />
        </div>
      </section>

    </main>
  );
}
