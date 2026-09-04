"use client";

import ScrollReveal from '@/components/ScrollReveal';
import HorizontalScrollSection from '@/components/HorizontalScrollSection';
import ProjectDeck from '@/components/ProjectDeck';
import GlobalAxisLine from '@/components/GlobalAxisLine';
import InteractiveImage from "@/components/InteractiveImage";
import CyberContact from '@/components/CyberContact';
import TypedReveal from '@/components/TypedReveal';
import ResumeAIAssistant from '@/components/ResumeAIAssistant';

export default function Home() {

  return (
    <main className="min-h-screen bg-transparent text-white selection:bg-white/20 overflow-x-hidden relative">
{/* Global Axis Line with Shooting Star */}
      <GlobalAxisLine />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-[85vh] md:min-h-[90vh] px-4 sm:px-12 md:px-32 relative perspective-[1200px] pt-16 md:pt-0">
        <ScrollReveal delay={0.2} className="relative z-10 w-full flex justify-center mt-10 md:mt-20">
          <div className="relative group hoverable cursor-default flex flex-col items-center text-center">
            
            {/* 3D Extruded Text - Responsive dual-view */}
            <h1 
              className="text-[clamp(2.6rem,11.5vw,14rem)] font-black leading-[0.9] tracking-tighter flex flex-col items-center transition-transform duration-700 hover:scale-105"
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
                className="text-transparent ml-0 md:ml-12 relative mt-1 md:mt-0"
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
            <div className="mt-8 md:mt-12 mb-3 md:mb-4 flex items-center gap-3 md:gap-4">
              <div className="w-8 md:w-12 h-[1px] bg-white/30"></div>
              <h2 className="text-lg md:text-2xl tracking-[0.3em] md:tracking-[0.4em] font-light text-white/90">
                程福 <span className="text-white/40 text-xs md:text-sm ml-2 tracking-widest">/ CHENGFU</span>
              </h2>
              <div className="w-8 md:w-12 h-[1px] bg-white/30"></div>
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.4} className="mt-2 md:mt-4 relative z-10 text-center px-4" style={{ transform: "translateZ(10px)" }}>
          <p className="text-white/50 text-xs sm:text-sm md:text-lg tracking-[0.25em] md:tracking-[0.4em] font-light">
            “ 少说空话 · 用作品说话 ”
          </p>
        </ScrollReveal>
      </section>

      {/* 01. Profile */}
      <section id="profile" className="relative flex scroll-mt-20 flex-col px-5 py-16 sm:px-12 md:flex-row md:px-32 md:py-32">
        <div className="w-full md:w-1/4 pb-6 md:pb-0 relative">
          <div className="md:pr-10 md:sticky md:top-[40vh] text-left md:text-right text-2xl md:text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">01</span>
            Profile
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <ScrollReveal>
            <div className="group transition-transform duration-400 ease-out hover:-translate-y-2 flex flex-col gap-8 items-start py-2">
              <div>
                <p className="text-white/85 text-base sm:text-lg md:text-xl font-light leading-relaxed mb-8 tracking-wide transition-colors duration-400 group-hover:text-white">
                  我是一名游走在代码与影像之间的创作者。<br /><br />
                  性格慢热，却因此拥有了极致专注与抗噪的能力。无论是沉浸在终端敲击 Python 脚本，还是在非线性剪辑时间线上死磕每一帧画面，我始终致力于一件事：将冰冷枯燥的底层逻辑，转化为极具人文温度的视觉与交互体验。
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    "SYS // PYTHON · NODE.JS", 
                    "AI // PROMPT ENG · LLM", 
                    "VISION // PHOTOGRAPHY · KDENLIVE", 
                    "DESIGN // MOTION · UI/UX", 
                    "CORE // MINIMALISM · LOGIC"
                  ].map((tag) => (
                    <div key={tag} className="inline-flex items-center px-3 py-1.5 rounded-full border border-white/15 bg-transparent hover:border-white/40 transition-all duration-300">
                      <span className="text-[10px] text-white/60 tracking-[0.15em] sm:tracking-[0.2em] font-mono mt-[1px] hover:text-white transition-colors">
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
      <div id="services" className="scroll-mt-20"><HorizontalScrollSection /></div>

      {/* 03. Experience */}
      <section id="experience" className="relative flex scroll-mt-20 flex-col px-5 py-16 sm:px-12 md:flex-row md:px-32 md:py-32">
        <div className="w-full md:w-1/4 pb-6 md:pb-0 relative">
          <div className="md:pr-10 md:sticky md:top-[40vh] text-left md:text-right text-2xl md:text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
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

              <div className="space-y-10 md:space-y-16 ml-0 md:ml-2 pl-8 md:pl-12 relative">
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
                    <div className="absolute -left-[30px] md:-left-[54px] top-1.5 w-4 h-4 bg-black border border-white/30 rounded-full group-hover:border-orange-400 group-hover:bg-orange-500/20 transition-all duration-500 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white/50 rounded-full group-hover:bg-orange-400 group-hover:shadow-[0_0_10px_#f97316] transition-all"></div>
                    </div>
                    
                    {/* Content: 彻底移除背景大框，接触后文字轻灵平滑上浮 */}
                    <div className="transition-transform duration-400 ease-out group-hover:-translate-y-2 py-3 pl-2 pr-4 border-b border-white/10 last:border-b-0 pb-10 mb-8">
                      <span className="text-[11px] md:text-xs tracking-[0.2em] text-orange-400/80 mb-2 block font-mono">{exp.date}</span>
                      <h4 className="text-xl md:text-2xl font-medium text-white mb-3 tracking-wide group-hover:text-white transition-colors">
                        <TypedReveal text={exp.title} delay={100} speed={40} cursorClassName="text-orange-400" />
                      </h4>
                      <p className="text-white/65 font-light text-sm md:text-base leading-relaxed relative z-10 mb-5 transition-colors duration-400 group-hover:text-white/85">
                        <TypedReveal text={exp.desc} delay={300} speed={15} cursorClassName="text-white/40" />
                      </p>
                      
                      <div className="flex flex-wrap gap-2 relative z-10">
                        {exp.tags.map(tag => (
                          <div key={tag} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/10 bg-transparent hover:border-orange-500/40 transition-all duration-300 group/tag">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]"></div>
                            <span className="text-[9px] sm:text-[10px] text-white/50 tracking-[0.15em] font-mono group-hover/tag:text-orange-200/90 transition-colors">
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

      {/* Editorial Breathing Space & Meteor Runway */}
      <section className="relative flex flex-col px-5 py-20 sm:px-12 md:flex-row md:px-32 md:py-32 pointer-events-none select-none" aria-hidden="true">
        <div className="w-full md:w-1/4 relative hidden md:block">
          <div className="md:pr-10 text-right font-mono text-[9px] tracking-[0.3em] text-white/25 uppercase">
            // INTERLUDE
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16 flex flex-col justify-center">
          <ScrollReveal delay={0.1}>
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.35em] text-white/35 uppercase mb-4">
              [ PHILOSOPHY & RUNTIME ]
            </p>
            <blockquote className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extralight tracking-tight text-white/85 leading-snug max-w-[24ch]">
              “ 格物以穷其理，<br />
              <span className="text-white/40 font-thin">明心以达其道。</span> ”
            </blockquote>
            <div className="mt-8 flex items-center gap-6 font-mono text-[9px] tracking-[0.25em] text-white/30">
              <span>LAT: 39°54&apos;N</span>
              <span className="h-2 w-px bg-white/15" />
              <span>LON: 116°23&apos;E</span>
              <span className="h-2 w-px bg-white/15" />
              <span>CORE: STABLE</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 04. Projects */}
      <section id="projects" className="relative flex scroll-mt-20 flex-col px-5 py-16 sm:px-12 md:flex-row md:px-32 md:py-32">
        <div className="w-full md:w-1/4 pb-6 md:pb-0 relative">
          <div className="md:pr-10 md:sticky md:top-[40vh] text-left md:text-right text-2xl md:text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">04</span>
            Projects
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <ProjectDeck />
        </div>
      </section>

      {/* 05. Honors */}
      <section id="honors" className="relative flex scroll-mt-20 flex-col px-5 py-16 sm:px-12 md:flex-row md:px-32 md:py-32">
        <div className="w-full md:w-1/4 pb-6 md:pb-0 relative">
          <div className="md:pr-10 md:sticky md:top-[40vh] text-left md:text-right text-2xl md:text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">05</span>
            Honors
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-12 mb-12 md:mb-16">
              <div className="group border-t border-white/15 pt-6 text-left transition-transform duration-400 ease-out hover:-translate-y-2">
                <div className="text-2xl md:text-3xl mb-3">📜</div>
                <div className="text-white font-medium text-base md:text-lg tracking-wide group-hover:text-white transition-colors">AI应用开发基础证书</div>
                <span className="font-mono text-[10px] text-white/40 tracking-widest mt-1 block">CERTIFIED APPLIED AI DEVELOPER</span>
              </div>
              <div className="group border-t border-white/15 pt-6 text-left transition-transform duration-400 ease-out hover:-translate-y-2">
                <div className="text-2xl md:text-3xl mb-3">🏅</div>
                <div className="text-white font-medium text-base md:text-lg tracking-wide group-hover:text-white transition-colors">PPT设计比赛 优秀奖</div>
                <span className="font-mono text-[10px] text-white/40 tracking-widest mt-1 block">FIRST-CLASS VISUAL PRESENTATION</span>
              </div>
            </div>
            
            <h3 className="text-white/80 font-light tracking-widest text-xs sm:text-sm mb-6 md:mb-8 text-center md:text-left min-h-[40px]">
              <TypedReveal text="“ 这些绝非终点，而是我向外探索未知领域的沿途风景。”" delay={200} speed={30} />
              <span className="block mt-2 text-[10px] sm:text-xs text-white/40">CERTIFICATE GALLERY</span>
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <InteractiveImage 
                  key={num}
                  layoutId={`cert-${num}`}
                  src={`/${num}.png`} 
                  alt={`Certificate ${num}`} 
                />
              ))}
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
      <section id="contact" className="relative flex scroll-mt-20 flex-col px-5 py-16 sm:px-12 md:flex-row md:px-32 md:py-32">
        <div className="w-full md:w-1/4 pb-6 md:pb-0 relative">
          <div className="md:pr-10 md:sticky md:top-[40vh] text-left md:text-right text-2xl md:text-3xl font-extralight tracking-[4px] text-white/80 uppercase">
            <span className="block text-xs text-white/40 tracking-[2px] mb-2">06</span>
            Contact
          </div>
        </div>
        <div className="w-full md:w-3/4 md:pl-16">
          <CyberContact />
        </div>
      </section>

      {/* Floating AI Assistant */}
      <ResumeAIAssistant />
    </main>
  );
}
