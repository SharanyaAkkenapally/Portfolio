'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { X, Calendar, ChevronDown, ChevronUp, Menu, TrendingUp } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Agentic RAG System for Financial Document Intelligence',
    date: 'Mar, 2026',
    shortDescription: 'Agentic RAG over financial reports with two-stage retrieval',
    fullDescription: [
      'Built an agentic RAG system using OpenAI Agents SDK over a financial report with an ingestion pipeline (layout-preserving text extraction, font-based section detection, GPT-4o Vision chart description, contextual header enrichment, and vector storage in Qdrant).',
      'Implemented two-stage retrieval (semantic search + cross-encoder reranking) achieving Faithfulness 4.92/5 and Retrieval Recall 4.24/5 on a G-Eval evaluation suite with custom financial domain rubrics logged to MLflow.',
    ],
    technologies: ['OpenAI Agents SDK', 'Qdrant', 'GPT-4o Vision', 'Cross-Encoder Reranking', 'G-Eval', 'MLflow', 'Python', 'RAG'],
    metrics: ['4.92/5 Faithfulness', '4.24/5 Recall'],
    gradient: 'from-purple-600 to-pink-600',
    accentBorder: 'border-purple-500/30',
    hoverBorder: 'hover:border-purple-500/60',
    tagBg: 'bg-purple-500/10 border-purple-500/30 text-purple-200',
  },
  {
    id: 2,
    title: 'Taxi Demand Prediction',
    date: 'Oct, 2024',
    shortDescription: 'Ensemble ML model for hourly demand forecasting',
    fullDescription: [
      'Conducted EDA and engineered time-based and interaction features to capture temporal patterns.',
      'Built and optimized an ensemble model (XGBoost, LightGBM, Random Forest) using Bayesian Optimization for hyperparameter tuning to improve hourly demand forecasting, resulting in 18% decrease in MAE.',
      'Integrated time-series weather forecasts, including lagged features and seasonal adjustments, to account for real-time environmental factors in demand fluctuations.',
    ],
    technologies: ['XGBoost', 'LightGBM', 'Random Forest', 'Bayesian Optimization', 'Time Series', 'Python'],
    metrics: ['18% ↓ MAE'],
    gradient: 'from-blue-600 to-cyan-600',
    accentBorder: 'border-blue-500/30',
    hoverBorder: 'hover:border-blue-500/60',
    tagBg: 'bg-blue-500/10 border-blue-500/30 text-blue-200',
  },
  {
    id: 3,
    title: 'Transformer-based TTS System for Speech Synthesis',
    date: 'Feb — Apr, 2024',
    shortDescription: 'Advanced TTS model with SpeechBrain framework',
    fullDescription: [
      'Developed a Transformer-based Text-to-Speech (TTS) model with the LJSpeech dataset, improving speech quality and optimizing performance using the SpeechBrain framework.',
      'Accelerated training using CUDA, cuDNN, and parallel processing, improving computational efficiency by 25%.',
      'Applied scaled positional encodings and dynamic batching, reducing Mel Error to 8.27e-02 and Stop Error by 10%.',
    ],
    technologies: ['Transformers', 'SpeechBrain', 'PyTorch', 'CUDA', 'LJSpeech'],
    metrics: ['25% Efficiency ↑', 'Mel Error 8.27e-02'],
    gradient: 'from-emerald-600 to-teal-600',
    accentBorder: 'border-emerald-500/30',
    hoverBorder: 'hover:border-emerald-500/60',
    tagBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200',
  },
  {
    id: 4,
    title: 'Dialogue Summarization: Fine-tuning LLM with PEFT',
    date: 'Dec 2023 — Jan 2024',
    shortDescription: 'Fine-tuned FLAN-T5 for dialogue summarization using LoRA',
    fullDescription: [
      'Explored and Fine-tuned FLAN-T5 Language Model from Hugging Face for dialogue summarization using prompt engineering, instruction fine-tuning, and in-context learning pipelines.',
      'Applied PEFT (LoRA), updating just 2–12% of parameters, reducing model size for fine-tuning and optimization.',
      'Improved ROUGE-1 by 17.47% and ROUGE-2 by 8.73% over human baseline summaries.',
    ],
    technologies: ['FLAN-T5', 'PEFT', 'LoRA', 'Hugging Face', 'Prompt Engineering', 'NLP'],
    metrics: ['17.47% ROUGE-1 ↑', '2–12% params updated'],
    gradient: 'from-orange-600 to-red-600',
    accentBorder: 'border-orange-500/30',
    hoverBorder: 'hover:border-orange-500/60',
    tagBg: 'bg-orange-500/10 border-orange-500/30 text-orange-200',
  },
  {
    id: 5,
    title: 'Automated Retail Product Classification using CNN',
    date: 'Oct — Dec, 2022',
    shortDescription: 'CNN-based classification system for grocery products',
    fullDescription: [
      'Designed CNN architectures (ResNet-18, GoogleNet, AlexNet) to classify grocery products, addressing class imbalance with weighting and oversampling.',
      'Performed data augmentation, model scaling and utilized grid search for hyperparameter optimization.',
      'Leveraged transfer learning by fine-tuning ResNet-18 with pre-trained ImageNet weights, resulting in an 8% increase in classification accuracy.',
    ],
    technologies: ['ResNet-18', 'GoogleNet', 'AlexNet', 'Transfer Learning', 'CNN', 'Computer Vision'],
    metrics: ['8% Accuracy ↑'],
    gradient: 'from-indigo-600 to-purple-600',
    accentBorder: 'border-indigo-500/30',
    hoverBorder: 'hover:border-indigo-500/60',
    tagBg: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-200',
  },
];

export default function ProjectsPage() {
  const [expandedProject, setExpandedProject] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'gallery' | 'workflow'>('gallery');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ['Projects', 'Experience', 'Education', 'Hobbies', 'Contact'];
  const getHref = (item: string) => item === 'Projects' ? '/projects' : item === 'Experience' ? '/experience' : item === 'Education' ? '/education' : `/${item.toLowerCase()}`;

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-black to-black" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-900/8 rounded-full blur-3xl" />
      </div>

      {/* Nav */}
      <nav className="relative z-50 p-4 md:p-6">
        <motion.div
          className="flex justify-between items-center max-w-7xl mx-auto"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link href="/">
            <motion.div className="text-xl md:text-2xl font-bold text-white tracking-tight" whileHover={{ scale: 1.05 }}>
              Portfolio
            </motion.div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item, index) => (
              <motion.div key={item} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                <Link
                  href={getHref(item)}
                  className={`relative text-sm font-medium transition-colors duration-300 group ${item === 'Projects' ? 'text-white' : 'text-gray-500 hover:text-white'}`}
                >
                  {item}
                  <span className={`absolute -bottom-0.5 left-0 h-px bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 rounded-full ${item === 'Projects' ? 'w-full' : 'w-0 group-hover:w-full'}`} />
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
                  <motion.div key={item} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ delay: index * 0.07 }}>
                    <Link href={getHref(item)} className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${item === 'Projects' ? 'text-white bg-white/5' : 'text-gray-400 hover:text-white hover:bg-white/5'}`} onClick={() => setMobileMenuOpen(false)}>
                      {item}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main */}
      <main className="relative z-10 px-6 py-10 pb-24">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold name-font mb-6">
              <span className="gradient-text">Projects</span>
            </h1>

            {/* View toggle */}
            <div className="inline-flex p-1 glass rounded-xl border border-white/10 gap-1">
              {(['gallery', 'workflow'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                    viewMode === mode
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/20'
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Gallery View */}
          <AnimatePresence mode="wait">
            {viewMode === 'gallery' && (
              <motion.div
                key="gallery"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {projects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="group"
                  >
                    <div className={`relative h-full glass rounded-2xl overflow-hidden border ${project.accentBorder} ${project.hoverBorder} transition-all duration-300`}>
                      {/* Gradient top bar */}
                      <div className={`h-px w-full bg-gradient-to-r ${project.gradient}`} />

                      <div className="p-5 h-full flex flex-col">
                        {/* Date + metric row */}
                        <div className="flex items-center justify-between mb-3">
                          <span className="inline-flex items-center gap-1.5 text-xs text-gray-600">
                            <Calendar className="w-3 h-3" />
                            {project.date}
                          </span>
                          {/* Key metric badge — always visible */}
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-gradient-to-r ${project.gradient} text-white`}>
                            <TrendingUp className="w-3 h-3" />
                            {project.metrics[0]}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-base font-bold text-white mb-2 leading-snug group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-pink-300 transition-all duration-300">
                          {project.title}
                        </h3>

                        {/* Short description */}
                        <p className="text-gray-500 text-xs leading-relaxed mb-4 flex-grow">
                          {project.shortDescription}
                        </p>

                        {/* Tech tags — first 3 visible */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <span key={tech} className={`px-2 py-0.5 rounded-md text-xs border ${project.tagBg}`}>
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 3 && (
                            <span className="px-2 py-0.5 rounded-md text-xs border border-white/10 text-gray-600">
                              +{project.technologies.length - 3}
                            </span>
                          )}
                        </div>

                        {/* Expandable details */}
                        <AnimatePresence>
                          {expandedProject === project.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-4 border-t border-white/5 space-y-4 mb-4">
                                <div>
                                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Details</h4>
                                  <ul className="space-y-2">
                                    {project.fullDescription.map((desc, idx) => (
                                      <li key={idx} className="flex items-start gap-2 text-xs text-gray-400 leading-relaxed">
                                        <span className="mt-1.5 w-1 h-1 rounded-full bg-purple-500 flex-shrink-0" />
                                        {desc}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">All Technologies</h4>
                                  <div className="flex flex-wrap gap-1.5">
                                    {project.technologies.map((tech) => (
                                      <span key={tech} className={`px-2 py-0.5 rounded-md text-xs border ${project.tagBg}`}>
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                {project.metrics.length > 1 && (
                                  <div>
                                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">All Metrics</h4>
                                    <div className="flex flex-wrap gap-1.5">
                                      {project.metrics.map((metric, idx) => (
                                        <span key={idx} className={`px-2.5 py-1 rounded-lg text-xs font-semibold bg-gradient-to-r ${project.gradient} text-white`}>
                                          {metric}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Expand toggle */}
                        <button
                          onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                          className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-gray-300 font-medium transition-colors mt-auto"
                        >
                          {expandedProject === project.id ? (
                            <><ChevronUp className="w-3.5 h-3.5" /> Show less</>
                          ) : (
                            <><ChevronDown className="w-3.5 h-3.5" /> View details</>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Workflow View */}
            {viewMode === 'workflow' && (
              <motion.div
                key="workflow"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <div className="relative w-full min-h-[400px] md:min-h-[700px] py-12">
                  <div className="relative flex justify-center items-center">
                    <div className="relative flex flex-col md:flex-row items-center gap-4 md:gap-2 justify-center">
                      {projects.map((project, index) => {
                        const shortTitle = project.title.length > 22
                          ? project.title.substring(0, 22) + '…'
                          : project.title;

                        return (
                          <div key={project.id} className="relative flex flex-col md:flex-row items-center">
                            {/* Node */}
                            <motion.div
                              className="relative cursor-pointer z-10"
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.5, delay: index * 0.15, type: 'spring', stiffness: 150 }}
                              onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                              whileHover={{ scale: 1.08, y: -6 }}
                              whileTap={{ scale: 0.96 }}
                            >
                              <div className={`w-32 h-32 md:w-36 md:h-36 rounded-2xl glass border border-white/10 flex flex-col items-center justify-center bg-gradient-to-br ${project.gradient} bg-opacity-20 hover:bg-opacity-30 transition-all duration-300 shadow-xl p-3 relative overflow-hidden`}>
                                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10`} />
                                <div className="text-center relative z-10">
                                  <div className="text-3xl font-bold text-white mb-1 drop-shadow">{project.id}</div>
                                  <div className="text-[10px] text-white/70 font-medium leading-tight px-1 line-clamp-3">{shortTitle}</div>
                                </div>
                              </div>

                              {/* Tooltip */}
                              <div className="hidden md:block absolute top-full left-1/2 -translate-x-1/2 mt-4 w-72 pointer-events-none z-30 opacity-0 group-hover:opacity-100">
                                <div className="glass rounded-xl p-4 border border-white/10 shadow-xl text-center">
                                  <div className="text-xs font-semibold text-white mb-1">{project.title}</div>
                                  <div className="text-xs text-gray-500">{project.date}</div>
                                  <div className="text-xs text-purple-400 mt-1.5">Click to view details</div>
                                </div>
                              </div>
                            </motion.div>

                            {/* Connector */}
                            {index < projects.length - 1 && (
                              <motion.div
                                className="flex items-center my-2 md:my-0 md:mx-2 z-0"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: index * 0.15 + 0.4 }}
                              >
                                <div className="relative w-2 h-10 md:w-10 md:h-2 overflow-hidden">
                                  <div className={`absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r ${project.gradient} rounded-full opacity-50`} />
                                  <motion.div
                                    className="absolute top-0 left-0 w-full h-full"
                                    animate={{ y: ['-100%', '100%'], x: ['-100%', '100%'] }}
                                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
                                  >
                                    <div className="w-full h-full bg-gradient-to-b md:bg-gradient-to-r from-transparent via-white/60 to-transparent rounded-full" />
                                  </motion.div>
                                </div>
                              </motion.div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Modal */}
                <AnimatePresence>
                  {expandedProject && (
                    <motion.div
                      className="fixed inset-0 z-50 flex items-center justify-center p-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setExpandedProject(null)}
                    >
                      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
                      <motion.div
                        className="relative glass rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto border border-white/10 shadow-2xl"
                        initial={{ scale: 0.92, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.92, opacity: 0, y: 20 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {(() => {
                          const project = projects.find((p) => p.id === expandedProject);
                          if (!project) return null;
                          return (
                            <>
                              <div className={`h-1 w-full bg-gradient-to-r ${project.gradient} rounded-t-2xl`} />
                              <div className="p-8">
                                <button onClick={() => setExpandedProject(null)} className="absolute top-6 right-6 text-gray-600 hover:text-white transition-colors">
                                  <X className="w-5 h-5" />
                                </button>

                                <div className="flex items-center gap-2 text-xs text-gray-600 mb-3">
                                  <Calendar className="w-3.5 h-3.5" />
                                  {project.date}
                                </div>
                                <h2 className="text-2xl font-bold text-white mb-5 leading-snug">{project.title}</h2>

                                {/* Metrics */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                  {project.metrics.map((metric, idx) => (
                                    <span key={idx} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r ${project.gradient} text-white`}>
                                      <TrendingUp className="w-3 h-3" />
                                      {metric}
                                    </span>
                                  ))}
                                </div>

                                <div className="mb-6">
                                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Description</h3>
                                  <ul className="space-y-2.5">
                                    {project.fullDescription.map((desc, idx) => (
                                      <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-400 leading-relaxed">
                                        <span className="mt-2 w-1 h-1 rounded-full bg-purple-500 flex-shrink-0" />
                                        {desc}
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div>
                                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Technologies</h3>
                                  <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                      <span key={tech} className={`px-2.5 py-1 rounded-lg text-xs border ${project.tagBg}`}>
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </>
                          );
                        })()}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
