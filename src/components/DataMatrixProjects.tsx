'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
  },
  {
    id: 5,
    title: '品牌视觉识别系统',
    description: '完整的 VI 设计与品牌指南',
    tech: ['Figma', 'Adobe Suite', 'Design System'],
    details: '从 Logo 到完整视觉系统的品牌设计。包含色彩规范、字体系统、图形元素、应用场景等完整的品牌指南。',
    highlights: ['视觉规范', '设计系统', '品牌策略', '应用落地'],
    category: 'DESIGN',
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
  },
];

const categories = ['ALL', 'AI', 'WEB', 'VIDEO', 'DESIGN'];

export default function DataMatrixProjects() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = selectedCategory === 'ALL'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const selectedProjectData = projects.find(p => p.id === selectedProject);

  return (
    <div className="relative min-h-screen py-32 px-8">
      {/* 标题 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center mb-20"
      >
        <h2 className="text-7xl font-light tracking-[0.3em] text-white mb-6">
          PROJECTS
        </h2>
        <div className="flex items-center justify-center gap-4">
          <div className="h-[1px] w-24 bg-white/20" />
          <span className="text-white/40 text-sm tracking-widest">DATA MATRIX</span>
          <div className="h-[1px] w-24 bg-white/20" />
        </div>
      </motion.div>

      {/* 分类过滤器 - 引力透镜效果 */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex justify-center gap-2 mb-24"
      >
        {categories.map((cat, idx) => (
          <motion.button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`
              relative px-8 py-3 text-xs tracking-[0.3em] font-light
              border transition-all duration-500
              ${
                selectedCategory === cat
                  ? 'border-white/40 text-white bg-white/5'
                  : 'border-white/10 text-white/40 hover:border-white/20 hover:text-white/60'
              }
            `}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {cat}

            {/* 选中指示器 */}
            {selectedCategory === cat && (
              <motion.div
                layoutId="categoryIndicator"
                className="absolute inset-0 border border-white/20"
                style={{ boxShadow: '0 0 20px rgba(255,255,255,0.1)' }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* 项目网格 */}
      <div className="max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {filteredProjects.map((project, idx) => (
              <DataPacketCard
                key={project.id}
                project={project}
                index={idx}
                isHovered={hoveredProject === project.id}
                onHover={() => setHoveredProject(project.id)}
                onLeave={() => setHoveredProject(null)}
                onClick={() => setSelectedProject(project.id)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 详情全屏展开 */}
      <AnimatePresence>
        {selectedProject && selectedProjectData && (
          <ProjectFullscreen
            project={selectedProjectData}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * 数据包卡片
 * 初始：极薄线框 + 编号
 * Hover：充能动画 + 内容解密显现
 */
interface DataPacketCardProps {
  project: typeof projects[0];
  index: number;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick: () => void;
}

function DataPacketCard({
  project,
  index,
  isHovered,
  onHover,
  onLeave,
  onClick,
}: DataPacketCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onClick}
      className="relative cursor-pointer group"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* 卡片容器 */}
      <div
        className={`
          relative min-h-[400px] p-8
          border transition-all duration-500
          ${
            isHovered
              ? 'border-white/30 bg-black/60 backdrop-blur-sm'
              : 'border-white/10 bg-transparent'
          }
        `}
      >
        {/* 充能边框动画 */}
        {isHovered && (
          <>
            {/* 顶边 */}
            <motion.div
              className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.4 }}
            />
            {/* 右边 */}
            <motion.div
              className="absolute top-0 right-0 w-[2px] bg-gradient-to-b from-transparent via-white to-transparent"
              initial={{ height: 0 }}
              animate={{ height: '100%' }}
              transition={{ duration: 0.4, delay: 0.1 }}
            />
            {/* 底边 */}
            <motion.div
              className="absolute bottom-0 right-0 h-[2px] bg-gradient-to-l from-transparent via-white to-transparent"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.4, delay: 0.2 }}
            />
            {/* 左边 */}
            <motion.div
              className="absolute bottom-0 left-0 w-[2px] bg-gradient-to-t from-transparent via-white to-transparent"
              initial={{ height: 0 }}
              animate={{ height: '100%' }}
              transition={{ duration: 0.4, delay: 0.3 }}
            />
          </>
        )}

        {/* 项目编号（始终显示） */}
        <div className="absolute top-4 right-4 text-white/20 text-sm font-mono">
          {String(project.id).padStart(2, '0')}
        </div>

        {/* 分类标签（始终显示） */}
        <div className={`
          text-xs tracking-[0.3em] mb-6 transition-all duration-500
          ${isHovered ? 'text-white/60' : 'text-white/30'}
        `}>
          [{project.category}]
        </div>

        {/* 标题（始终显示） */}
        <h3 className={`
          text-xl font-light mb-4 transition-all duration-500
          ${isHovered ? 'text-white' : 'text-white/50'}
        `}>
          {project.title}
        </h3>

        {/* 内容（Hover 时解密显现） */}
        <AnimatePresence>
          {isHovered && (
            <>
              {/* 描述 - 逐行解密 */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="text-white/70 text-sm mb-6 leading-relaxed"
              >
                {project.description}
              </motion.p>

              {/* 技术栈 - 逐个显现 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.6 }}
                className="flex flex-wrap gap-2 mb-6"
              >
                {project.tech.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + i * 0.05 }}
                    className="text-xs text-white/50 border border-white/20 px-2 py-1"
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>

              {/* CRT 扫描线效果 */}
              <motion.div
                className="absolute inset-0 pointer-events-none overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{
                    top: ['0%', '100%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* 点击提示 */}
        <div className={`
          absolute bottom-4 left-8 text-xs text-white/20 tracking-widest
          transition-opacity duration-300
          ${isHovered ? 'opacity-100' : 'opacity-0'}
        `}>
          CLICK TO EXTRACT
        </div>
      </div>

      {/* Hover 发光效果 */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 -z-10 blur-xl bg-white/5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.div>
  );
}

/**
 * 项目全屏详情
 * 点击卡片：放大到全屏 + 内容重排
 * 关闭：反向播放动画
 */
interface ProjectFullscreenProps {
  project: typeof projects[0];
  onClose: () => void;
}

function ProjectFullscreen({ project, onClose }: ProjectFullscreenProps) {
  return (
    <>
      {/* 背景遮罩 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 bg-black/95 backdrop-blur-md z-50"
        onClick={onClose}
      />

      {/* 全屏内容 */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-8 pointer-events-none"
      >
        <div className="relative w-full max-w-5xl h-full max-h-[90vh] overflow-y-auto pointer-events-auto">
          {/* 关闭按钮 */}
          <button
            onClick={onClose}
            className="absolute top-0 right-0 z-10 text-white/60 hover:text-white transition-colors p-4"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M18 6L6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          {/* 内容区 */}
          <div className="bg-black/80 border border-white/20 p-12 backdrop-blur-sm">
            {/* 头部信息 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              {/* 编号 + 分类 */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-white/40 text-sm font-mono">
                  PROJECT {String(project.id).padStart(2, '0')}
                </span>
                <div className="h-[1px] flex-1 bg-white/10" />
                <span className="text-white/40 text-xs tracking-[0.3em]">[{project.category}]</span>
              </div>

              {/* 标题 */}
              <h2 className="text-5xl font-light text-white mb-6 leading-tight">
                {project.title}
              </h2>

              {/* 描述 */}
              <p className="text-white/60 text-lg leading-relaxed">
                {project.description}
              </p>
            </motion.div>

            <div className="w-full h-[1px] bg-white/10 mb-12" />

            {/* 详细信息 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-12"
            >
              <h3 className="text-white/60 text-sm tracking-[0.3em] mb-6">OVERVIEW</h3>
              <p className="text-white/80 text-base leading-relaxed">
                {project.details}
              </p>
            </motion.div>

            {/* 亮点 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-12"
            >
              <h3 className="text-white/60 text-sm tracking-[0.3em] mb-6">KEY FEATURES</h3>
              <div className="grid grid-cols-2 gap-4">
                {project.highlights.map((highlight, i) => (
                  <motion.div
                    key={highlight}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="relative p-6 border border-white/10 bg-white/5 group hover:border-white/20 transition-all"
                  >
                    {/* 角标 */}
                    <div className="absolute top-2 right-2 text-white/20 text-xs font-mono">
                      {String(i + 1).padStart(2, '0')}
                    </div>

                    {/* 内容 */}
                    <span className="text-white/80 text-sm">{highlight}</span>

                    {/* Hover 效果 */}
                    <motion.div
                      className="absolute inset-0 border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={false}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* 技术栈 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-12"
            >
              <h3 className="text-white/60 text-sm tracking-[0.3em] mb-6">TECH STACK</h3>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + i * 0.05 }}
                    className="text-sm text-white/70 border border-white/20 px-4 py-2 hover:bg-white/5 transition-colors"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* 操作按钮 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex gap-4"
            >
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-4 text-center border border-white/30 text-white/80 hover:bg-white/5 transition-all text-sm tracking-widest"
                >
                  VIEW SOURCE
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-4 text-center bg-white text-black hover:bg-white/90 transition-all text-sm tracking-widest font-medium"
                >
                  LIVE DEMO
                </a>
              )}
            </motion.div>
          </div>

          {/* 装饰性扫描线 */}
          <motion.div
            className="absolute inset-0 pointer-events-none overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
              animate={{
                top: ['0%', '100%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
