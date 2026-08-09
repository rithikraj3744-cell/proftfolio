import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Code2, Network, Database, Layout, Lightbulb, GraduationCap, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO, CORE_INTERESTS } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const interestIcons = [
    <Brain className="w-5 h-5 text-cyan-400" />,
    <Cpu className="w-5 h-5 text-purple-400" />,
    <Code2 className="w-5 h-5 text-indigo-400" />,
    <Lightbulb className="w-5 h-5 text-amber-400" />,
    <Database className="w-5 h-5 text-emerald-400" />,
    <Network className="w-5 h-5 text-blue-400" />,
    <Layout className="w-5 h-5 text-teal-400" />,
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-xs font-mono-code text-cyan-300 mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>BACKGROUND & FOCUS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="gradient-text-cyan-purple">Me</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            A quick overview of my academic background, technical passion, and core computing disciplines.
          </p>
        </div>

        {/* Top Grid: Bio Card + Highlight Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel p-8 rounded-2xl border-slate-800 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-heading text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span>Passionate IT Student & Developer</span>
              </h3>
              <p className="text-slate-300 text-base leading-relaxed mb-6">
                {PERSONAL_INFO.bioLong}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>College: <strong>BIT Sathyamangalam</strong></span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>Degree: <strong>B.Tech IT (3rd Year)</strong></span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Location: <strong>Tamil Nadu, India</strong></span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Goal: <strong>AI & Software Engineering</strong></span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Metrics Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            <div className="glass-panel p-6 rounded-2xl border-slate-800 flex flex-col justify-center items-start">
              <span className="text-3xl sm:text-4xl font-extrabold text-cyan-400 font-mono-code mb-1">
                4+
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Featured Projects</span>
              <span className="text-[11px] text-slate-300 mt-2">AI, Web & Mobile solutions</span>
            </div>

            <div className="glass-panel p-6 rounded-2xl border-slate-800 flex flex-col justify-center items-start">
              <span className="text-3xl sm:text-4xl font-extrabold text-purple-400 font-mono-code mb-1">
                120+
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">DSA Problems</span>
              <span className="text-[11px] text-slate-300 mt-2">LeetCode problem solving</span>
            </div>

            <div className="glass-panel p-6 rounded-2xl border-slate-800 flex flex-col justify-center items-start">
              <span className="text-3xl sm:text-4xl font-extrabold text-indigo-400 font-mono-code mb-1">
                3rd Year
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">IT Student</span>
              <span className="text-[11px] text-slate-300 mt-2">Bannari Amman Inst. Tech</span>
            </div>

            <div className="glass-panel p-6 rounded-2xl border-slate-800 flex flex-col justify-center items-start">
              <span className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono-code mb-1">
                100%
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Dedication</span>
              <span className="text-[11px] text-slate-300 mt-2">Targeting internships & roles</span>
            </div>
          </motion.div>

        </div>

        {/* Core Interest Domains */}
        <div className="mt-8">
          <h3 className="text-xs font-mono-code uppercase tracking-wider text-slate-400 mb-6 text-center">
            CORE DOMAINS & TECHNICAL FOCUS
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_INTERESTS.map((interest, idx) => (
              <motion.div
                key={interest.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-panel glass-panel-hover p-5 rounded-xl border-slate-800/80 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
                    {interestIcons[idx % interestIcons.length]}
                  </div>
                  <h4 className="font-heading font-bold text-sm text-white mb-1.5">
                    {interest.title}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {interest.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
