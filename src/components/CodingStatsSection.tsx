import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Github, Code, ExternalLink, Flame, GitCommit, Star, GitBranch } from 'lucide-react';
import { CODING_STATS, PERSONAL_INFO } from '../data/portfolioData';

export const CodingStatsSection: React.FC = () => {
  const { leetcode, github } = CODING_STATS;

  // Mock contribution matrix visual for GitHub grid effect
  const generateContributionCells = () => {
    const cells = [];
    for (let i = 0; i < 91; i++) {
      let level = 0;
      const rand = Math.random();
      if (rand > 0.45) level = 1;
      if (rand > 0.7) level = 2;
      if (rand > 0.88) level = 3;
      if (rand > 0.96) level = 4;
      cells.push({ id: i, level });
    }
    return cells;
  };

  const cells = generateContributionCells();

  return (
    <section id="coding-activity" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/50 text-xs font-mono-code text-emerald-300 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>ALGORITHMIC METRICS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Coding Activity & <span className="gradient-text-emerald-cyan">Stats</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Problem-solving consistency across competitive programming platforms and GitHub source repositories.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LeetCode Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 glass-panel p-6 sm:p-8 rounded-2xl border-slate-800 flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                    <Code className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">LeetCode Profile</h3>
                    <p className="text-xs font-mono-code text-slate-400">@{leetcode.username}</p>
                  </div>
                </div>

                <a
                  href={PERSONAL_INFO.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-500/40 transition-all text-xs flex items-center gap-1.5"
                >
                  <span>View Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Total Solved highlight */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-mono-code text-slate-400 uppercase tracking-wider block">
                    Total Solved Problems
                  </span>
                  <span className="text-3xl font-extrabold text-white font-mono-code">
                    {leetcode.totalSolved}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono-code text-slate-400 uppercase tracking-wider block">
                    Acceptance Rate
                  </span>
                  <span className="text-lg font-bold text-emerald-400 font-mono-code">
                    {leetcode.acceptanceRate}
                  </span>
                </div>
              </div>

              {/* Difficulty Breakdown Bars */}
              <div className="space-y-4 mb-6">
                {/* Easy */}
                <div>
                  <div className="flex justify-between text-xs font-mono-code mb-1">
                    <span className="text-emerald-400 font-bold">Easy ({leetcode.easy})</span>
                    <span className="text-slate-400">{Math.round((leetcode.easy / leetcode.totalSolved) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${(leetcode.easy / leetcode.totalSolved) * 100}%` }} />
                  </div>
                </div>

                {/* Medium */}
                <div>
                  <div className="flex justify-between text-xs font-mono-code mb-1">
                    <span className="text-amber-400 font-bold">Medium ({leetcode.medium})</span>
                    <span className="text-slate-400">{Math.round((leetcode.medium / leetcode.totalSolved) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: `${(leetcode.medium / leetcode.totalSolved) * 100}%` }} />
                  </div>
                </div>

                {/* Hard */}
                <div>
                  <div className="flex justify-between text-xs font-mono-code mb-1">
                    <span className="text-rose-400 font-bold">Hard ({leetcode.hard})</span>
                    <span className="text-slate-400">{Math.round((leetcode.hard / leetcode.totalSolved) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full bg-rose-400 rounded-full" style={{ width: `${(leetcode.hard / leetcode.totalSolved) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 text-[11px] font-mono-code text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1 text-amber-400">
                <Flame className="w-3.5 h-3.5" /> Daily Problem Streak Active
              </span>
              <span>DSA Focus</span>
            </div>
          </motion.div>

          {/* GitHub Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 glass-panel p-6 sm:p-8 rounded-2xl border-slate-800 flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                    <Github className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">GitHub Activity</h3>
                    <p className="text-xs font-mono-code text-slate-400">@{github.username}</p>
                  </div>
                </div>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all text-xs flex items-center gap-1.5"
                >
                  <span>GitHub Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Stats Counters */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 text-center">
                  <GitBranch className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                  <span className="text-xl font-bold font-mono-code text-white block">{github.totalRepos}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider">Public Repos</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 text-center">
                  <GitCommit className="w-4 h-4 text-indigo-400 mx-auto mb-1" />
                  <span className="text-xl font-bold font-mono-code text-white block">{github.contributionsThisYear}+</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider">Contributions</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 text-center">
                  <Star className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                  <span className="text-xl font-bold font-mono-code text-white block">{github.starsEarned}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider">Stars Earned</span>
                </div>
              </div>

              {/* Mock Contribution Grid */}
              <h4 className="text-xs font-mono-code text-slate-400 uppercase tracking-wider mb-2">
                Contribution Heatmap Preview
              </h4>
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 mb-6">
                <div className="grid grid-rows-7 grid-flow-col gap-1 overflow-x-auto pb-1">
                  {cells.map((cell) => (
                    <div
                      key={cell.id}
                      className={`w-2.5 h-2.5 rounded-sm ${cell.level === 0 ? 'bg-slate-800/60' : cell.level === 1 ? 'bg-cyan-950 border border-cyan-800/40' : cell.level === 2 ? 'bg-cyan-700' : cell.level === 3 ? 'bg-cyan-500' : 'bg-cyan-300'}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 text-[11px] font-mono-code text-slate-400 flex items-center justify-between">
              <span>Primary Tech: Python, JavaScript, C++, Java</span>
              <span className="text-cyan-400 font-semibold">Active Commits</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
