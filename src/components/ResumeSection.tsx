import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Eye, Sparkles, CheckCircle2, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ResumeSection: React.FC = () => {
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-slate-950/60">
      {/* Ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-8 sm:p-12 rounded-3xl border-slate-800 relative overflow-hidden text-center shadow-2xl"
        >
          {/* Subtle top glow bar */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500" />

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-xs font-mono-code text-cyan-300 mb-6">
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>CURRICULUM VITAE</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Want to know more about my <span className="gradient-text-cyan-purple">technical journey?</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Download my complete academic and professional resume highlighting core coursework in IT, machine learning prototypes, full-stack applications, and problem-solving milestones.
          </p>

          {/* Feature Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-300 mb-10">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> B.Tech IT Syllabus
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" /> AI/ML Projects
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-purple-400" /> DSA & Web Stack
            </span>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Rithikraj_A_Resume.pdf"
              className="px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all flex items-center justify-center gap-2 group"
            >
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              <span>Download Resume (PDF)</span>
            </a>

            <button
              onClick={() => setShowPreviewModal(true)}
              className="px-8 py-4 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <Eye className="w-4 h-4 text-cyan-400" />
              <span>Preview Resume</span>
            </button>
          </div>
        </motion.div>

      </div>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {showPreviewModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel w-full max-w-4xl h-[85vh] rounded-2xl border-slate-700 p-6 flex flex-col relative shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-heading font-bold text-white text-base sm:text-lg">
                    Resume Document Viewer — Rithikraj A
                  </h3>
                </div>

                <button
                  onClick={() => setShowPreviewModal(false)}
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* PDF Embed / Object */}
              <div className="flex-1 w-full bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
                <object
                  data={PERSONAL_INFO.resumeUrl}
                  type="application/pdf"
                  className="w-full h-full"
                >
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <FileText className="w-12 h-12 text-cyan-400 mb-3" />
                    <p className="text-slate-300 text-sm mb-4">
                      Unable to embed PDF viewer directly in browser.
                    </p>
                    <a
                      href={PERSONAL_INFO.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 rounded-xl font-semibold text-xs text-white bg-cyan-500 shadow-md"
                    >
                      Open PDF in New Tab
                    </a>
                  </div>
                </object>
              </div>

              <div className="pt-4 mt-2 flex items-center justify-between text-xs text-slate-400">
                <span>Rithikraj A • Bannari Amman Institute of Technology</span>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download="Rithikraj_A_Resume.pdf"
                  className="text-cyan-400 font-semibold hover:underline flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Save File
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
