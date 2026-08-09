import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, CheckCircle2, Bookmark } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-xs font-mono-code text-cyan-300 mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC TIMELINE</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education <span className="gradient-text-cyan-purple">Journey</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            My academic foundation in Information Technology and secondary education background.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-indigo-500 to-purple-500/20 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
            {EDUCATION_TIMELINE.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot Icon */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/30 z-20">
                    <GraduationCap className="w-4 h-4 text-cyan-400" />
                  </div>

                  {/* Content Card */}
                  <div className="w-full sm:w-[calc(50%-2.5rem)] ml-12 sm:ml-0">
                    <div className="glass-panel p-6 rounded-2xl border-slate-800 relative group hover:border-cyan-500/30 transition-all">
                      
                      {/* Current Tag */}
                      {item.isCurrent && (
                        <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full text-[10px] font-mono-code font-bold uppercase bg-emerald-500 text-slate-950 shadow-md">
                          Enrolled (Current)
                        </span>
                      )}

                      <div className="flex items-center justify-between text-xs font-mono-code text-cyan-400 mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{item.period}</span>
                        </span>
                        <span className="text-slate-400">{item.status}</span>
                      </div>

                      <h3 className="font-heading text-lg font-bold text-white mb-1">
                        {item.institution}
                      </h3>

                      <p className="text-sm font-semibold text-slate-300 mb-1">
                        {item.degree} — <span className="text-cyan-400">{item.field}</span>
                      </p>

                      <p className="text-xs font-mono-code text-emerald-400 mb-4">
                        Grade: {item.grade}
                      </p>

                      {/* Highlights */}
                      <ul className="space-y-1.5 pt-3 border-t border-slate-800/60">
                        {item.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
