'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';
import { Menu, X, Code2, Brain, BarChart2, Cloud, MapPin, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming & Databases',
    Icon: Code2,
    gradient: 'from-blue-500 to-cyan-500',
    borderColor: 'border-blue-500/30',
    hoverBorderColor: 'hover:border-blue-500/60',
    tagBg: 'bg-blue-500/10',
    tagBorder: 'border-blue-500/30',
    tagText: 'text-blue-200',
    iconBg: 'bg-blue-500/20',
    skills: ['Python', 'SQL', 'Java', 'Data Structures'],
  },
  {
    title: 'AI / ML',
    Icon: Brain,
    gradient: 'from-purple-500 to-pink-500',
    borderColor: 'border-purple-500/30',
    hoverBorderColor: 'hover:border-purple-500/60',
    tagBg: 'bg-purple-500/10',
    tagBorder: 'border-purple-500/30',
    tagText: 'text-purple-200',
    iconBg: 'bg-purple-500/20',
    skills: ['LangChain', 'LangGraph', 'RAG', 'MCP', 'Multi-agent Orchestration', 'Vector Databases', 'LLM Fine-Tuning', 'PyTorch', 'TensorFlow', 'Keras', 'Transformers', 'NLP', 'Scikit-learn', 'Hugging Face', 'OpenAI SDK', 'DeepEval', 'MLflow', 'Langfuse'],
  },
  {
    title: 'Data & Analysis',
    Icon: BarChart2,
    gradient: 'from-amber-500 to-orange-500',
    borderColor: 'border-amber-500/30',
    hoverBorderColor: 'hover:border-amber-500/60',
    tagBg: 'bg-amber-500/10',
    tagBorder: 'border-amber-500/30',
    tagText: 'text-amber-200',
    iconBg: 'bg-amber-500/20',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    title: 'Cloud & DevOps',
    Icon: Cloud,
    gradient: 'from-emerald-500 to-teal-500',
    borderColor: 'border-emerald-500/30',
    hoverBorderColor: 'hover:border-emerald-500/60',
    tagBg: 'bg-emerald-500/10',
    tagBorder: 'border-emerald-500/30',
    tagText: 'text-emerald-200',
    iconBg: 'bg-emerald-500/20',
    skills: ['Azure', 'GCP', 'Docker', 'Kubernetes', 'Git'],
  },
];

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; vx: number; vy: number }>>([]);
  const animationFrameRef = useRef<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const width = window.innerWidth || 1920;
      const height = window.innerHeight || 1080;
      const initialParticles = Array.from({ length: 25 }, (_, i) => ({
        id: i,
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      }));
      setParticles(initialParticles);
      const handleMouseMove = (e: MouseEvent) => setMousePosition({ x: e.clientX, y: e.clientY });
      window.addEventListener('mousemove', handleMouseMove);
      let animationId: number;
      const animate = () => {
        setParticles((prev) => {
          if (prev.length === 0) return prev;
          return prev.map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vx: p.x <= 0 || p.x >= width ? -p.vx : p.vx,
            vy: p.y <= 0 || p.y >= height ? -p.vy : p.vy,
          }));
        });
        animationId = requestAnimationFrame(animate);
        animationFrameRef.current = animationId;
      };
      animationId = requestAnimationFrame(animate);
      animationFrameRef.current = animationId;
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
      };
    } catch (error) {
      console.error('Error in particle animation:', error);
    }
  }, []);

  const navItems = [
    { name: 'Projects', href: '/projects' },
    { name: 'Experience', href: '/experience' },
    { name: 'Education', href: '/education' },
    { name: 'Hobbies', href: '/hobbies' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-purple-400 rounded-full"
            style={{ left: particle.x, top: particle.y, opacity: 0.15 }}
            animate={{ scale: [1, 1.8, 1], opacity: [0.15, 0.4, 0.15] }}
            transition={{ duration: 3 + (particle.id % 3), repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Mouse follower glow */}
      <motion.div
        className="absolute rounded-full pointer-events-none z-0"
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(147,51,234,0.07) 0%, transparent 65%)',
        }}
        animate={{ x: mousePosition.x - 300, y: mousePosition.y - 300 }}
        transition={{ type: 'spring', stiffness: 40, damping: 20 }}
      />

      {/* Static background blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-purple-900/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-pink-900/10 rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 p-4 md:p-6">
        <motion.div
          className="flex justify-between items-center max-w-7xl mx-auto"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div className="text-xl md:text-2xl font-bold text-white tracking-tight" whileHover={{ scale: 1.05 }}>
            Portfolio
          </motion.div>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item, index) => (
              <motion.div key={item.name} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                <Link href={item.href} className="relative text-gray-400 hover:text-white transition-colors duration-300 group text-sm font-medium">
                  {item.name}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-300 rounded-full" />
                </Link>
              </motion.div>
            ))}
          </div>

          <button className="md:hidden text-white p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </motion.div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden mt-4 overflow-hidden">
              <div className="glass rounded-xl border border-white/10 p-4 space-y-1">
                {navItems.map((item, index) => (
                  <motion.div key={item.name} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ delay: index * 0.07 }}>
                    <Link href={item.href} className="block text-gray-300 hover:text-white hover:bg-white/5 rounded-lg px-3 py-2.5 text-sm font-medium transition-all" onClick={() => setMobileMenuOpen(false)}>
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <main className="relative z-10 px-6 pt-4 pb-24">
        <div className="max-w-7xl mx-auto">

          {/* Two-column hero */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-center min-h-[calc(100vh-110px)]">

            {/* LEFT — Photo + social */}
            <motion.div
              className="lg:col-span-2 flex flex-col items-center gap-10"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              {/* Photo with decorative rings */}
              <div className="relative flex items-center justify-center">
                {/* Outer glow halo */}
                <div
                  className="absolute rounded-full blur-2xl opacity-30"
                  style={{
                    width: '320px',
                    height: '320px',
                    background: 'conic-gradient(from 0deg, #7c3aed, #db2777, #7c3aed)',
                  }}
                />
                {/* Spinning dashed ring */}
                <motion.div
                  className="absolute rounded-full border-2 border-dashed border-purple-500/25"
                  style={{ width: '308px', height: '308px' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                />
                {/* Solid ring */}
                <div
                  className="absolute rounded-full border border-purple-500/40"
                  style={{ width: '284px', height: '284px' }}
                />
                {/* Photo */}
                <div className="relative w-60 h-60 md:w-64 md:h-64 rounded-full overflow-hidden border-[3px] border-black shadow-2xl shadow-purple-900/40">
                  <Image
                    src="/profile.jpg"
                    alt="Sharanya Akkenapally"
                    width={256}
                    height={256}
                    className="object-cover w-full h-full object-top"
                    priority
                    unoptimized
                  />
                </div>
                {/* Company badge */}
                <motion.div
                  className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 glass rounded-full border border-white/10 shadow-lg shadow-black/50 whitespace-nowrap"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-sm shadow-green-400/50 animate-pulse" />
                  <span className="text-xs text-gray-300 font-medium">Associate @ PwC · Toronto</span>
                </motion.div>
              </div>

              {/* Social icons */}
              <motion.div
                className="flex gap-3"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
              >
                {[
                  { href: 'https://www.linkedin.com/in/sharanyaakkenapally/', Icon: Linkedin, label: 'LinkedIn' },
                  { href: 'https://github.com/SharanyaAkkenapally', Icon: Github, label: 'GitHub' },
                  { href: 'mailto:sharanyaakkenapally@gmail.com', Icon: Mail, label: 'Email' },
                ].map(({ href, Icon, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-3 glass rounded-xl border border-white/10 text-gray-500 hover:text-purple-400 hover:border-purple-500/40 transition-all duration-200"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT — Name, bio, buttons */}
            <motion.div
              className="lg:col-span-3 text-center lg:text-left"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
            >
              {/* Role badge */}
              <motion.div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-300 text-xs font-medium mb-6 tracking-wide"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                AI Engineer
              </motion.div>

              {/* Name */}
              <motion.h1
                className="text-5xl md:text-7xl font-bold mb-5 name-font"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.55 }}
              >
                <span className="gradient-text">Sharanya</span>
                <br />
                <span className="text-white">Akkenapally</span>
              </motion.h1>

              {/* Location */}
              <motion.div
                className="flex items-center gap-1.5 text-gray-600 mb-8 justify-center lg:justify-start"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75 }}
              >
                <MapPin className="w-3.5 h-3.5 text-purple-600" />
                <span className="text-xs tracking-wide">Toronto, Ontario, Canada</span>
              </motion.div>

              {/* Bio */}
              <motion.div
                className="space-y-3 mb-10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85 }}
              >
                <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                  I build AI systems that go beyond generating responses — systems that understand context, make decisions, use tools, and carry out complex tasks autonomously.
                </p>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                  My work spans multi-agent orchestration, MCP tools, RAG pipelines, LLM evaluation frameworks, and observability — turning business problems into reliable, scalable AI solutions.
                </p>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-wrap gap-3 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.95 }}
              >
                <motion.a
                  href="/CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold text-white shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-shadow btn-primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Resume
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </motion.a>
                <Link href="/contact">
                  <motion.button
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm glass rounded-xl font-semibold text-gray-300 border border-white/10 hover:border-purple-500/40 hover:text-white transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Get in Touch
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Section divider */}
          <div className="my-20 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Skills section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-1.5">
                Skills &amp; <span className="gradient-text">Technologies</span>
              </h2>
              <p className="text-gray-600 text-xs tracking-wide uppercase">Tools and frameworks I work with</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skillCategories.map((cat, catIndex) => (
                <motion.div
                  key={cat.title}
                  className={`glass rounded-2xl overflow-hidden border ${cat.borderColor} ${cat.hoverBorderColor} transition-all duration-300`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + catIndex * 0.1 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  {/* Gradient accent bar */}
                  <div className={`h-px w-full bg-gradient-to-r ${cat.gradient}`} />
                  <div className="p-5">
                    {/* Category header */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-1.5 rounded-lg ${cat.iconBg} flex-shrink-0`}>
                        <cat.Icon className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-sm font-semibold text-white">{cat.title}</h3>
                      <span className="ml-auto text-xs text-gray-700 font-mono tabular-nums">{cat.skills.length}</span>
                    </div>
                    {/* Skill tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all duration-150 cursor-default select-none
                            ${cat.tagBg} ${cat.tagBorder} ${cat.tagText}
                            hover:scale-105 hover:brightness-125`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
