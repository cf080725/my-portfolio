"use client";
import { useRef, useEffect } from "react";

const services = [
  { title: "AI Coding", desc: "平时写写 Python 脚本解放双手，或者用 Prompt 定制一些能干活的本地 AI 小工具，构建专属工作流。", tag: "#效率革命" },
  { title: "视觉重构", desc: "从极简暗黑到高阶动效，用代码构建极具空间感与立体感的顶级网页体验，每一帧都充满张力。", tag: "#高级动效" },
  { title: "PPT 优化", desc: "学术汇报或商业路演，从大纲梳理到定制化的高级动效，保证你的演示在台上能撑起场子。", tag: "#视觉叙事" },
  { title: "视频剪辑", desc: "活动宣传片或混剪。只要提供素材，哪怕是废片，也能通过节奏、踩点和调色把它盘活。", tag: "#踩点调色" },
];

export default function HorizontalScrollSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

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
    }
  };

  // Lock ENTIRE page scroll and map wheel to horizontal scroll when hovering over the ENTIRE SECTION
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleWheel = (e: WheelEvent) => {
      // Prevent the native vertical scrolling
      e.preventDefault();
      // Scroll the track horizontally
      if (trackRef.current) {
        trackRef.current.scrollLeft += e.deltaY + e.deltaX;
      }
    };

    // Use passive: false so we can call e.preventDefault()
    section.addEventListener("wheel", handleWheel, { passive: false });
    return () => section.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <section 
      ref={sectionRef} 
      data-lenis-prevent="true"
      className="flex px-12 md:px-32 py-32 relative border-t border-white/5"
    >
      {/* CRITICAL: data-lenis-prevent="true" prevents the Lenis smooth scroller from scrolling the page when hovering over this section */}
      
      {/* Left Side: English Title */}
      <div className="w-1/4 hidden md:block pr-10 text-right shrink-0 z-20 pointer-events-none">
        <div className="sticky top-[40vh] text-3xl font-extralight tracking-[4px] text-white/90 uppercase">
          <span className="block text-xs text-white/40 tracking-[2px] mb-2">02</span>
          Services
          <p className="text-white/60 mt-6 font-light tracking-widest text-sm leading-relaxed normal-case">
            — 凭手艺吃饭，<br/>我能为你做什么：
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
          className="relative z-10 w-full overflow-x-auto hide-scrollbar flex gap-8 cursor-grab active:cursor-grabbing pb-8"
        >
          {services.map((svc, i) => (
            <div 
              key={i} 
              data-hover-image="placeholder"
              className="relative w-[300px] md:w-[360px] h-[480px] rounded-xl interactive group flex flex-col justify-between overflow-hidden shrink-0 shadow-[0_20px_40px_rgba(0,0,0,0.5)] border border-white/10 transition-transform duration-500 hover:-translate-y-2 hover:border-white/40 bg-[#050505]"
            >
              {/* Sunrise to Sunset Realistic IMAGE Masked purely to the cards */}
              <div 
                className="absolute inset-0 z-0 opacity-80 mix-blend-lighten transition-transform duration-1000 group-hover:scale-110"
                style={{
                  // Reverted back to the highly realistic sunrise-to-sunset landscape photo from Unsplash
                  backgroundImage: `url('https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?q=80&w=2872&auto=format&fit=crop')`,
                  backgroundSize: "400% 100%", // 4 cards, so width is 400% to span all of them
                  backgroundPosition: `${(i / (services.length - 1)) * 100}% 50%`,
                  backgroundRepeat: "no-repeat"
                }}
              />
              
              {/* Gradient overlay to make text readable */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 z-10 pointer-events-none"></div>

              <div className="relative z-20 p-8 flex flex-col h-full pointer-events-none select-none">
                <div className="text-white/40 font-mono text-6xl font-black absolute top-6 right-6 opacity-30 group-hover:opacity-100 group-hover:text-white/90 transition-all duration-500">
                  0{i+1}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 mt-10 group-hover:text-white transition-colors relative z-10 shadow-black drop-shadow-lg">
                  {svc.title}
                </h3>
                <p className="text-white/90 font-light leading-relaxed mb-8 flex-grow text-base shadow-black drop-shadow-md">
                  {svc.desc}
                </p>
                <div className="mt-auto">
                  <span className="inline-block px-4 py-2 rounded-full border border-white/40 text-xs text-white/90 tracking-widest bg-black/40 backdrop-blur-md">
                    {svc.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
          
          {/* Spacer block */}
          <div className="w-[10vw] shrink-0"></div>
        </div>
      </div>
      
    </section>
  );
}
