'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { MapPin, Calendar, Briefcase, Menu, X, ChevronDown } from 'lucide-react';

const experiences = [
  {
    id: 1,
    company: 'PwC',
    position: 'Associate — Cloud, Data & AI',
    location: 'Toronto, Ontario, Canada',
    type: 'Permanent Full-time',
    period: 'May 2026 — Present',
    workType: 'Hybrid',
    description: [
      'Contributed to the development of an AI-powered adjudication system using an enterprise AI development framework to automate the processing of reimbursement claims.',
      'Developed multi-agent system with specialized agents responsible for document extraction using OCR, policy validation, and adjudication.',
      'Designed and developed Model Context Protocol (MCP) tools to enable AI agents to access external data sources, retrieve relevant information, apply business rules, and execute defined operations throughout the workflow.',
      'Implemented and deployed AI solution on Microsoft Azure by containerizing the MCP tools server, API gateway, and frontend services and deploying them to Azure Container Apps.',
      'Developed data quality capabilities, including data warehouse connectivity, data profiling, and automated analysis of data quality violations to identify recurring patterns and support the assessment of data integrity.',
      'Evaluated and optimized agentic AI systems using small language models (SLMs) and implementing observability capabilities using Langfuse.',
      'Developed an automated batch-processing pipeline for defined evaluation scenarios to support systematic testing, benchmarking, and assessment of SLM-based systems across different configurations.',
      'Implemented GEPA optimizer integration with MLflow and refined evaluation configurations to support iterative experimentation, performance assessment, and optimization of agentic AI systems, resulting in a functional evaluation and optimization framework for SLM-based applications.',
    ],
    accentGradient: 'from-purple-500 to-pink-500',
    accentBorder: 'border-purple-500/50',
    dotColor: 'bg-purple-500',
    badgeBg: 'bg-purple-500/15 border-purple-500/30 text-purple-300',
    isCurrent: true,
  },
  {
    id: 2,
    company: 'Draft & Goal',
    position: 'Data Scientist',
    location: 'Montreal, Quebec, Canada',
    type: 'Permanent Full-time',
    period: 'Feb 2025 — April 2026',
    workType: 'Hybrid',
    description: [
      'Designed and deployed production-grade LLM and agentic AI systems powering content and marketing workflows for enterprise clients, supporting large-scale automation.',
      'Built multi-agent orchestration pipelines that plan tasks, retrieve context, call tools/APIs, and execute actions autonomously, reducing manual operations by 82%.',
      'Implemented retrieval-augmented generation (RAG) pipelines using vector databases and embeddings, improving contextual response relevance to 85% based on internal evaluation benchmarks.',
      'Developed a workflow-generation chatbot that converts natural language requests into executable workflows using structured prompts, schema validation, and agents with tool-calling capabilities.',
      'Engineered context-aware agents with memory, tool selection, and MCPs, improving multi-step task completion rates by 27% through iterative benchmarking, structured prompt refinement, and tool-selection optimization.',
      'Designed internal agent evaluation pipelines and test harnesses, including automated response validation, output scoring, and hallucination detection, reducing unreliable outputs through automated validation.',
      'Benchmarked multiple orchestration and retrieval strategies to optimize performance, achieving measurable gains in latency (↓20%) and answer consistency through prompt optimization.',
      'Built predictive ML models using Prophet, ARIMA, and XGBoost for time-series forecasting and business analytics. Deployed containers on Azure.',
      'Contributed to a no-code AI workflow builder platform, enabling non-technical users to design and launch agentic systems, increasing client adoption of AI workflows.',
      'Mentored and managed interns, leading task allocation, technical guidance, and code reviews.',
    ],
    accentGradient: 'from-blue-500 to-violet-500',
    accentBorder: 'border-blue-500/50',
    dotColor: 'bg-blue-500',
    badgeBg: 'bg-blue-500/15 border-blue-500/30 text-blue-300',
    isCurrent: false,
  },
  {
    id: 3,
    company: 'Cognizant',
    position: 'Data Science Intern',
    location: 'Hyderabad, India',
    type: 'Internship',
    period: 'Mar 2022 — June 2022',
    workType: 'Remote',
    description: [
      'Built end-to-end fraud detection systems using LSTM models deployed via scalable Python services, improving detection accuracy by 15%.',
      'Designed scalable ETL and ML pipelines for large datasets using Python, SQL, and cloud storage.',
      'Containerized services with Docker & Kubernetes, implemented CI/CD and model monitoring for reliable production deployment.',
      'Collaborated with data engineers to build distributed pipelines and event-driven workflows.',
    ],
    accentGradient: 'from-cyan-500 to-teal-500',
    accentBorder: 'border-cyan-500/50',
    dotColor: 'bg-cyan-500',
    badgeBg: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300',
    isCurrent: false,
  },
];

export default function ExperiencePage() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ['Projects', 'Experience', 'Education', 'Hobbies', 'Contact'];
  const getHref = (item: string) => item === 'Experience' ? '/experience' : item === 'Projects' ? '/projects' : item === 'Education' ? '/education' : `/${item.toLowerCase()}`;

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-black to-black" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-900/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-900/10 rounded-full blur-3xl" />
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
                  className={`relative text-sm font-medium transition-colors duration-300 group ${item === 'Experience' ? 'text-white' : 'text-gray-500 hover:text-white'}`}
                >
                  {item}
                  <span className={`absolute -bottom-0.5 left-0 h-px bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 rounded-full ${item === 'Experience' ? 'w-full' : 'w-0 group-hover:w-full'}`} />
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
                    <Link href={getHref(item)} className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${item === 'Experience' ? 'text-white bg-white/5' : 'text-gray-400 hover:text-white hover:bg-white/5'}`} onClick={() => setMobileMenuOpen(false)}>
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
        <div className="max-w-4xl mx-auto">

          {/* Page header */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <Briefcase className="w-5 h-5 text-purple-500" />
              <span className="text-xs text-gray-600 uppercase tracking-widest font-medium">Career</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold name-font">
              <span className="gradient-text">Experience</span>
            </h1>
            <p className="text-gray-600 mt-3 text-sm">{experiences.length} positions · AI & Data Science</p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical rail */}
            <div className="absolute left-5 top-3 bottom-3 w-px bg-gradient-to-b from-purple-500/40 via-pink-500/20 to-transparent" />

            <div className="space-y-10">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  className="relative pl-16"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-6 flex items-center justify-center w-10 h-10">
                    <div className={`w-3 h-3 rounded-full ${exp.dotColor} shadow-lg ${exp.isCurrent ? 'animate-pulse' : ''}`}
                      style={{ boxShadow: exp.isCurrent ? '0 0 12px rgba(168,85,247,0.6)' : undefined }}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className={`glass rounded-2xl border ${exp.accentBorder} border-opacity-30 overflow-hidden cursor-pointer group transition-all duration-300 hover:border-opacity-60`}
                    onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
                  >
                    {/* Gradient top bar */}
                    <div className={`h-px w-full bg-gradient-to-r ${exp.accentGradient}`} />

                    <div className="p-6">
                      {/* Header row */}
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <h2 className="text-lg font-bold text-white">{exp.position}</h2>
                            {exp.isCurrent && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-green-500/15 border border-green-500/30 text-green-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                Current
                              </span>
                            )}
                          </div>
                          <p className={`text-base font-semibold bg-gradient-to-r ${exp.accentGradient} bg-clip-text text-transparent`}>{exp.company}</p>
                        </div>
                        <motion.div
                          animate={{ rotate: expandedId === exp.id ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="text-gray-600 group-hover:text-gray-400 transition-colors flex-shrink-0 mt-1"
                        >
                          <ChevronDown className="w-5 h-5" />
                        </motion.div>
                      </div>

                      {/* Meta chips */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                        <span className="text-gray-700">·</span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                        <span className="text-gray-700">·</span>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs border ${exp.badgeBg}`}>
                          {exp.workType}
                        </span>
                      </div>

                      {/* Preview bullet */}
                      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">{exp.description[0]}</p>

                      {/* Expandable details */}
                      <AnimatePresence>
                        {expandedId === exp.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 pt-5 border-t border-white/5">
                              <ul className="space-y-3">
                                {exp.description.map((point, idx) => (
                                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-400 leading-relaxed">
                                    <span className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 bg-gradient-to-r ${exp.accentGradient}`} style={{ minWidth: '4px', minHeight: '4px' }} />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Expand label */}
                      <div className="mt-4 text-xs text-gray-600 group-hover:text-gray-400 transition-colors font-medium">
                        {expandedId === exp.id ? 'Show less' : `View all ${exp.description.length} highlights`}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
