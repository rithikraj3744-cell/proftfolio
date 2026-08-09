import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, BookOpen, Terminal, CheckCircle2, Calendar } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export const AchievementsSection: React.FC = () => {
  const getBadgeIcon = (cat: string) => {
    switch (cat) {
      case 'Hackathon':
        return <Trophy className="w-4 h-4 text-amber-400" />;
      case 'Certification':
        return <Award className="w-4 h-4 text-cyan-400" />;
      case 'Workshop':
        return <BookOpen className="w-4 h-4 text-purple-400" />;
      case 'Academic':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case 'Coding':
        return <Terminal className="w-4 h-4 text-indigo-400" />;
      default:
        return <Award className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-800/50 text-xs font-mono-code text-purple-300 mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>MILESTONES & RECOGNITION</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Achievements & <span className="gradient-text-cyan-purple">Activities</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Hackathons, technical certifications, coding practice milestones, and academic engagements.
          </p>
        </div>

        {/* Grid of Achievements Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border-slate-800 flex flex-col justify-between"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-code bg-slate-900 border border-slate-800 text-slate-300">
                    {getBadgeIcon(item.category)}
                    <span>{item.badgeText}</span>
                  </span>

                  <span className="text-[11px] font-mono-code text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-cyan-400" />
                    <span>{item.date}</span>
                  </span>
                </div>

                <h3 className="font-heading text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-xs font-mono-code text-cyan-400/90 mb-4">
                  {item.organization}
                </p>

                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                <span>Verified Milestone</span>
                <span className="text-cyan-400 font-mono-code">BIT Campus</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
