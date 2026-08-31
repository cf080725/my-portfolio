"use client";
import { useRef, useEffect, useState } from "react";

import TypedReveal from "./TypedReveal";

const services = [
  { 
    title: "AI Coding", 
    desc: "探索人机协作边界。通过定制化 Prompt 与 Python 脚本构建专属自动化工作流，打破效能瓶颈，彻底解放生产力。", 
    tag: "SYS_CORE // PYTHON · PROMPT ENG · LLM",
    hoverImage: "/coding.png"
  },
  { 
    title: "PPT 优化", 
    desc: "视觉叙事重塑。无论是顶级商业路演还是核心学术汇报，从底层逻辑梳理到影院级定制动效，让你的演示具备压倒性说服力。", 
    tag: "VISUAL // KEYNOTE · MOTION · UI DESIGN",
    hoverImage: "/Snipaste_2026-08-12_20-30-26.png"
  },
  { 
    title: "视觉重构", 
    desc: "从极简暗黑美学到空间级 3D 动效，用底层代码编织极具张力的顶级网页体验，让每一次滚动都成为一场视觉盛宴。", 
    tag: "ENGINE // REACT · WEBGL · FRAMER",
    hoverImage: "/visual_reconstruction.png"
  },
  { 
    title: "视频剪辑", 
    desc: "赋予画面生命力。用精准的剪辑节奏、极致的踩点与电影级色彩重构，将碎片化素材盘活为极具情绪张力的视听大片。", 
    tag: "MEDIA // PREMIERE · AE · COLOR GRADE",
    hoverImage: "/Snipaste_2026-08-12_20-35-35.png"
  },
];

const IMAGES = {
  morning: "/sunrise_realistic.png",
  noon: "/noon_realistic.png",
  sunset: "/sunset_realistic.png"
};

export default function HorizontalScrollSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const targetScrollLeft = useRef(0);
  const wheelFrame = useRef<number | null>(null);

  // Drag-to-scroll logic
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.pageX - (trackRef.current?.offsetLeft || 0);
    scrollLeft.current = trackRef.current?.scrollLeft || 0;
  };
  const handleMouseLeave = () => { isDragging.current = false; };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - (trackRef.current?.offsetLeft || 0);
    const walk = (x - startX.current) * 2;
    if (trackRef.current) {
      trackRef.current.scrollLeft = scrollLeft.current - walk;
      targetScrollLeft.current = trackRef.current.scrollLeft;
    }
  };

  const handleScroll = () => {
    if (trackRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = trackRef.current;
      const maxScroll = scrollWidth - clientWidth;
      if (wheelFrame.current === null) {
        targetScrollLeft.current = scrollLeft;
      }
      setScrollProgress(maxScroll > 0 ? scrollLeft / maxScroll : 0);
    }
  };

  // Lock scroll only when hovering over the track
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    targetScrollLeft.current = track.scrollLeft;

    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) return;

      const cards = track.querySelectorAll<HTMLElement>(".interactive");
      const firstCard = cards.item(0)?.getBoundingClientRect();
      const lastCard = cards.item(cards.length - 1)?.getBoundingClientRect();
      const isInsideCardBand = firstCard && lastCard
        && e.clientX >= firstCard.left
        && e.clientX <= lastCard.right
        && e.clientY >= firstCard.top
        && e.clientY <= firstCard.bottom;

      if (!isInsideCardBand) return;

      const { scrollWidth, clientWidth } = track;
      const maxScroll = scrollWidth - clientWidth;
      const deltaScale = e.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? 16
        : e.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? clientWidth
          : 1;
      const rawDelta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const delta = rawDelta * deltaScale;
      const edgeTolerance = 2;
      const currentTarget = Math.min(maxScroll, Math.max(0, targetScrollLeft.current));
      const scrollingPastStart = delta < 0 && currentTarget <= edgeTolerance;
      const scrollingPastEnd = delta > 0 && currentTarget >= maxScroll - edgeTolerance;

      if (delta === 0 || scrollingPastStart || scrollingPastEnd) {
        targetScrollLeft.current = track.scrollLeft;
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      targetScrollLeft.current = Math.min(maxScroll, Math.max(0, currentTarget + delta));

      if (wheelFrame.current !== null) return;
      wheelFrame.current = requestAnimationFrame(() => {
        track.scrollLeft = targetScrollLeft.current;
        wheelFrame.current = null;
      });
    };

    track.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      track.removeEventListener("wheel", handleWheel);
      if (wheelFrame.current !== null) {
        cancelAnimationFrame(wheelFrame.current);
      }
    };
  }, []);

  // Calculate opacities
  const opacityMorning = Math.max(0, 1 - scrollProgress * 2); // 1 to 0 by 50%
  const opacityNoon = scrollProgress < 0.5 
    ? scrollProgress * 2 
    : Math.max(0, 1 - (scrollProgress - 0.5) * 2); // 0 to 1 to 0
  const opacitySunset = Math.max(0, (scrollProgress - 0.5) * 2); // 0 to 1 from 50%
  return (
    <section className="flex flex-col md:flex-row px-5 sm:px-12 md:px-32 py-16 md:py-32 relative border-t border-white/5">
      
      {/* Left Side: English Title */}
      <div className="w-full md:w-1/4 pb-8 md:pb-0 md:pr-10 text-left md:text-right shrink-0 z-20 pointer-events-none">
        <div className="md:sticky md:top-[40vh] text-2xl md:text-3xl font-extralight tracking-[4px] text-white/90 uppercase">
          <span className="block text-xs text-white/40 tracking-[2px] mb-2">02</span>
          Services
          <p className="text-white/60 mt-3 md:mt-6 font-light tracking-widest text-xs md:text-sm leading-relaxed normal-case">
            — <TypedReveal text="凭手艺吃饭，" delay={200} /><br/>
            <TypedReveal text="我能为你做什么：" delay={800} />
          </p>
        </div>
      </div>

      {/* Right Side: Horizontal Scrolling Track */}
      <div className="w-full md:w-3/4 md:pl-16 relative">
        <div 
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onScroll={handleScroll}
          className="services-track hide-scrollbar relative z-10 flex w-full snap-x snap-mandatory gap-5 overflow-x-auto pb-4 active:cursor-grabbing touch-auto md:cursor-grab md:snap-none md:gap-8 md:pb-8"
          style={{ WebkitOverflowScrolling: "touch", overscrollBehaviorX: "contain" }}
        >
          {services.map((svc, i) => (
            <div 
              key={i} 
              data-hover-image={svc.hoverImage}
              className="interactive group relative h-[480px] w-[var(--service-card-width)] max-w-none shrink-0 snap-center overflow-hidden rounded-2xl border border-white/10 transition-colors duration-500 hover:border-white/30 md:h-[600px]"
            >
              {/* IMAGE 1: Morning */}
              <div 
                className="absolute inset-0 z-0 mix-blend-lighten transition-transform duration-1000 group-hover:scale-110"
                style={{
                  backgroundImage: `url('${IMAGES.morning}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  opacity: opacityMorning * 0.8
                }}
              />

              {/* IMAGE 2: Noon */}
              <div 
                className="absolute inset-0 z-0 mix-blend-lighten transition-transform duration-1000 group-hover:scale-110"
                style={{
                  backgroundImage: `url('${IMAGES.noon}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  opacity: opacityNoon * 0.8
                }}
              />

              {/* IMAGE 3: Sunset */}
              <div 
                className="absolute inset-0 z-0 mix-blend-lighten transition-transform duration-1000 group-hover:scale-110"
                style={{
                  backgroundImage: `url('${IMAGES.sunset}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  opacity: opacitySunset * 0.8
                }}
              />
              
              {/* Gradient overlay to make text readable */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20 z-10 pointer-events-none"></div>

              <div className="relative z-20 p-6 md:p-8 flex flex-col h-full pointer-events-none select-none">
                <div className="text-white/40 font-mono text-4xl md:text-6xl font-black absolute top-5 right-5 md:top-6 md:right-6 opacity-30 group-hover:opacity-100 group-hover:text-white/90 transition-all duration-500">
                  0{i+1}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3 mt-6 md:mt-10 group-hover:text-white transition-colors relative z-10 shadow-black drop-shadow-lg">
                  {svc.title}
                </h3>
                <p className="text-white/90 font-light leading-relaxed mb-6 flex-grow text-sm md:text-base shadow-black drop-shadow-md">
                  <TypedReveal text={svc.desc} delay={i * 200 + 200} speed={20} />
                </p>
                <div className="text-[10px] md:text-xs font-mono tracking-widest text-white/60 bg-black/50 px-3 py-1.5 md:px-4 md:py-2 rounded-full w-max backdrop-blur-sm border border-white/10 group-hover:border-white/30 transition-colors">
                  {svc.tag}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="md:hidden mt-2 text-center text-white/40 text-[11px] tracking-widest font-mono flex items-center justify-center gap-2">
          <span>←</span>
          <span>滑动探索更多</span>
          <span>→</span>
        </div>
      </div>
    </section>
  );
}
