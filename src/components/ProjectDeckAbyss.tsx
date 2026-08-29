'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticCard from './MagneticCard';
import RevealOnScroll, { ParallaxLayer } from './RevealOnScroll';

const projects = [
  {
    id: 1,
    title: 'AI 本地知识库助手',
    description: '基于 Ollama 和 Streamlit 构建的本地 AI 知识库系统',
    tech: ['Python', 'Ollama', 'Streamlit', 'ChromaDB'],
    details: '利用本地大语言模型实现私密、高效的知识库管理。支持文档上传、向量化存储、智能检索和对话式查询。无需联网，数据完全本地化。',
    highlights: ['本地化部署', '向量数据库', 'RAG 检索增强', '隐私保护'],
    category: 'AI',
    github: 'https://github.com/username/ai-knowledge',
    demo: 'https://demo.example.com',
    depth: 0, // 视差深度层级
  },
  {
    id: 2,
    title: '极简主义技术自留地',
    description: '个人技术博客，追求内容与设计的极致平衡',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'MDX'],
    details: '以极简主义为设计哲学的技术博客平台。采用 MDX 支持交互式代码示例，实现深色模式、全文搜索、标签分类等功能。',
    highlights: ['服务端渲染', 'MDX 支持', '全文搜索', '响应式设计'],
    category: 'WEB',
    github: 'https://github.com/username/blog',
    demo: 'https://blog.example.com',
    depth: 1,
  },
  {
    id: 3,
    title: '视频剪辑工作流自动化',
    description: 'FFmpeg + Python 实现的批量视频处理工具',
    tech: ['Python', 'FFmpeg', 'OpenCV', 'MoviePy'],
    details: '自动化视频剪辑工作流，支持批量转码、智能裁剪、字幕烧录、水印添加等功能。大幅提升视频后期处理效率。',
    highlights: ['批量处理', '智能识别', '格式转换', 'CLI 工具'],
    category: 'VIDEO',
    github: 'https://github.com/username/video-tools',
    depth: 2,
  },
  {
    id: 4,
    title: '数据可视化仪表盘',
    description: '实时数据监控与分析平台',
    tech: ['React', 'D3.js', 'WebSocket', 'Node.js'],
    details: '实时数据可视化仪表盘，支持多种图表类型、自定义主题、数据导出。通过 WebSocket 实现毫秒级数据更新。',
    highlights: ['实时更新', '交互图表', '自定义主题', '数据导出'],
    category: 'WEB',
    github: 'https://github.com/username/dashboard',
    demo: 'https://dashboard.example.com',
    depth: 0,
  },
  {
    id: 5,
    title: '品牌视觉识别系统',
    description: '完整的 VI 设计与品牌指南',
    tech: ['Figma', 'Adobe Suite', 'Design System'],
    details: '从 Logo 到完整视觉系统的品牌设计。包含色彩规范、字体系统、图形元素、应用场景等完整的品牌指南。',
    highlights: ['视觉规范', '设计系统', '品牌策略', '应用落地'],
    category: 'DESIGN',
    depth: 1,
  },
  {
    id: 6,
    title: 'LLM 提示词工程工具',
    description: 'Prompt 管理与优化平台',
    tech: ['TypeScript', 'OpenAI API', 'Supabase'],
    details: 'Prompt 版本管理、A/B 测试、效果评估工具。帮助团队协作管理和优化 LLM 提示词，提升 AI 应用质量。',
    highlights: ['版本管理', 'A/B 测试', '效果评估', '团队协作'],
    category: 'AI',
    github: 'https://github.com/username/prompt-tool',
    depth: 2,
  },
];

const categories = ['ALL', 'AI', 'WEB', 'VIDEO', 'DESIGN'];

export default function ProjectDeckAbyss() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredProjects = selectedCategory === 'ALL'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const selectedProjectData = projects.find(p => p.id === selectedProject);

  // 鼠标移动追踪（用于光标效果）
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen py-20"
      onMouseMove={handleMouseMove}
    >
      {/* 光标跟随效果（聚光灯） */}
      <div
        className="absolute pointer-events-none z-0 transition-opacity duration-300"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          width: '600px',
          height: '600px',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)',
        }}
      />

      {/* 标题区 */}
      <RevealOnScroll direction="fade" className="mb-16">
        <h2 className="text-6xl font-light tracking-wider text-white text-center mb-4">
          PROJECTS
        </h2>
        <div className="w-24 h-[1px] bg-white/20 mx-auto" />
      </RevealOnScroll>

      {/* 分类过滤器 */}
      <RevealOnScroll direction="up" delay={0.2} className="mb-20">
        <div className="flex justify-center gap-4">
          {categories.map((cat, idx) => (
            <motion.button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`
                relative px-6 py-2 text-sm tracking-widest transition-colors
                ${selectedCategory === cat ? 'text-white' : 'text-white/40'}
              `}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              {cat}
              {selectedCategory === cat && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 border border-white/40"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </RevealOnScroll>

      {/* 项目网格（多层视差） */}
      <div className="max-w-7xl mx-auto px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {filteredProjects.map((project, idx) => (
              <ParallaxLayer
                key={project.id}
                speed={project.depth * 0.2}
                className="relative"
              >
                <RevealOnScroll
                  direction="up"
                  delay={idx * 0.1}
                  parallaxSpeed={0.3 + project.depth * 0.2}
                >
                  <MagneticCard
                    strength={0.2}
                    className="cursor-pointer"
                    onClick={() => setSelectedProject(project.id)}
                  >
                    <div
                      className="
                        relative p-8 min-h-[320px]
                        bg-black/40 backdrop-blur-sm
                        border border-white/5
                        transition-all duration-500
                        hover:bg-black/60 hover:border-white/20
                      "
                    >
                      {/* 项目编号 */}
                      <div className="absolute top-4 right-4 text-white/20 text-sm font-mono">
                        {String(project.id).padStart(2, '0')}
                      </div>

                      {/* 分类标签 */}
                      <div className="text-white/40 text-xs tracking-widest mb-4">
                        {project.category}
                      </div>

                      {/* 标题 */}
                      <h3 className="text-xl font-light text-white mb-4 leading-tight">
                        {project.title}
                      </h3>

                      {/* 描述 */}
                      <p className="text-white/60 text-sm mb-6 line-clamp-2">
                        {project.description}
                      </p>

                      {/* 技术栈 */}
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.tech.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="text-xs text-white/40 border border-white/10 px-2 py-1"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 3 && (
                          <span className="text-xs text-white/40">
                            +{project.tech.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Hover 提示 */}
                      <div className="absolute bottom-4 left-8 text-white/20 text-xs opacity-0 hover:opacity-100 transition-opacity">
                        CLICK TO VIEW
                      </div>
                    </div>
                  </MagneticCard>
                </RevealOnScroll>
              </ParallaxLayer>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 详情侧边栏 */}
      <AnimatePresence>
        {selectedProject && selectedProjectData && (
          <>
            {/* 背景遮罩 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
              onClick={() => setSelectedProject(null)}
            />

            {/* 侧边栏 */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 h-full w-full md:w-[600px] bg-black border-l border-white/10 z-50 overflow-y-auto"
            >
              {/* 关闭按钮 */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-8 right-8 text-white/60 hover:text-white transition-colors z-10"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M18 6L6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>

              <div className="p-12">
                {/* 编号 */}
                <div className="text-white/20 text-sm font-mono mb-4">
                  PROJECT {String(selectedProjectData.id).padStart(2, '0')}
                </div>

                {/* 标题 */}
                <h2 className="text-4xl font-light text-white mb-4">
                  {selectedProjectData.title}
                </h2>

                {/* 分类 */}
                <div className="text-white/40 text-sm tracking-widest mb-8">
                  {selectedProjectData.category}
                </div>

                <div className="w-full h-[1px] bg-white/10 mb-8" />

                {/* 描述 */}
                <p className="text-white/80 text-base leading-relaxed mb-8">
                  {selectedProjectData.details}
                </p>

                {/* 亮点 */}
                <div className="mb-8">
                  <h3 className="text-white/60 text-sm tracking-widest mb-4">HIGHLIGHTS</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedProjectData.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="p-4 border border-white/10 bg-white/5"
                      >
                        <span className="text-white/80 text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 技术栈 */}
                <div className="mb-8">
                  <h3 className="text-white/60 text-sm tracking-widest mb-4">TECH STACK</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProjectData.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-sm text-white/60 border border-white/20 px-3 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 链接 */}
                <div className="flex gap-4">
                  {selectedProjectData.github && (
                    <a
                      href={selectedProjectData.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 text-center border border-white/20 text-white/80 hover:bg-white/5 transition-colors"
                    >
                      VIEW CODE
                    </a>
                  )}
                  {selectedProjectData.demo && (
                    <a
                      href={selectedProjectData.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 text-center bg-white text-black hover:bg-white/90 transition-colors"
                    >
                      LIVE DEMO
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
