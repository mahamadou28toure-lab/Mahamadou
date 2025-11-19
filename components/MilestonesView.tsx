import React from 'react';
import { Milestone } from '../types';
import { Flag, CheckCircle2, Calendar, ArrowDown } from 'lucide-react';

interface MilestonesViewProps {
  milestones: Milestone[];
}

export const MilestonesView: React.FC<MilestonesViewProps> = ({ milestones }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-slide-up pb-10">
      <div className="relative ml-4 md:ml-8">
        {/* Continuous Line */}
        <div className="absolute left-0 top-4 bottom-0 w-[2px] bg-gradient-to-b from-primary via-zinc-800 to-zinc-900/0"></div>

        <div className="space-y-12">
          {milestones.map((milestone, idx) => (
            <div key={idx} className="relative pl-12 group">
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 transition-all duration-300 group-hover:scale-110">
                <div className="w-5 h-5 bg-zinc-950 border-2 border-primary rounded-full flex items-center justify-center relative z-10">
                  <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_12px_rgba(59,130,246,1)]"></div>
                </div>
                <div className="absolute inset-0 bg-primary/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <div className="bg-zinc-900/60 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-zinc-800/60 hover:border-primary/30 hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] transition-all duration-300">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-3">
                      <span className="bg-zinc-800/50 p-1.5 rounded-lg border border-zinc-700/50 text-zinc-400 text-sm font-mono">
                        #{idx + 1}
                      </span>
                      {milestone.title}
                    </h3>
                    <p className="text-zinc-400 mt-2 leading-relaxed">{milestone.description}</p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-1.5 bg-zinc-950/50 rounded-full text-zinc-300 text-sm font-medium whitespace-nowrap border border-zinc-800 shadow-inner">
                    <Calendar className="w-4 h-4 text-primary" />
                    {milestone.estimatedDate}
                  </div>
                </div>

                <div className="bg-zinc-950/30 rounded-xl p-5 border border-zinc-800/30">
                  <h4 className="text-xs font-bold text-zinc-500 mb-4 uppercase tracking-widest flex items-center gap-2">
                     <Flag className="w-3 h-3" />
                     Entregables Clave
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {milestone.deliverables.map((deliverable, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-3 text-sm text-zinc-300 group/item">
                        <CheckCircle2 className="w-5 h-5 text-green-500/70 group-hover/item:text-green-400 mt-0.5 shrink-0 transition-colors" />
                        <span className="group-hover/item:text-white transition-colors">{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
          
          {/* Finish Line */}
          <div className="relative pl-12 opacity-50">
             <div className="absolute -left-[5px] top-0 w-3 h-3 bg-zinc-800 rounded-full"></div>
             <div className="text-zinc-600 text-sm italic flex items-center gap-2">
                <Flag className="w-4 h-4" />
                Fin del proyecto
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};