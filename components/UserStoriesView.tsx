import React from 'react';
import { UserStory } from '../types';
import { User, Star, CheckSquare, Zap } from 'lucide-react';

interface UserStoriesViewProps {
  stories: UserStory[];
}

const PriorityBadge = ({ priority }: { priority: string }) => {
  const styles = {
    High: {
        bg: 'bg-red-500/10',
        text: 'text-red-400',
        border: 'border-red-500/20',
        icon: <Zap className="w-3 h-3 mr-1" fill="currentColor" />
    },
    Medium: {
        bg: 'bg-amber-500/10',
        text: 'text-amber-400',
        border: 'border-amber-500/20',
        icon: <div className="w-2 h-2 rounded-full bg-amber-400 mr-1.5" />
    },
    Low: {
        bg: 'bg-blue-500/10',
        text: 'text-blue-400',
        border: 'border-blue-500/20',
        icon: <div className="w-2 h-2 rounded-full bg-blue-400 mr-1.5" />
    },
  };
  const style = styles[priority as keyof typeof styles] || styles.Medium;

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border ${style.bg} ${style.text} ${style.border}`}>
      {style.icon}
      {priority}
    </span>
  );
};

export const UserStoriesView: React.FC<UserStoriesViewProps> = ({ stories }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up pb-8">
      {stories.map((story, idx) => (
        <div key={idx} className="bg-zinc-900/60 backdrop-blur-sm rounded-xl shadow-lg border border-zinc-800/60 overflow-hidden hover:shadow-xl hover:border-zinc-700 transition-all duration-300 hover:-translate-y-1 group flex flex-col h-full">
          
          {/* Card Header */}
          <div className="p-5 border-b border-zinc-800/60 flex justify-between items-start bg-zinc-900/40">
            <div className="flex-1 pr-3">
              <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono mb-2">
                <span>US-{idx + 101}</span>
              </div>
              <h3 className="font-bold text-zinc-100 leading-tight group-hover:text-primary transition-colors" title={story.title}>
                {story.title}
              </h3>
            </div>
            <PriorityBadge priority={story.priority} />
          </div>
          
          {/* Card Body */}
          <div className="p-5 flex-1 space-y-4 relative">
            <div className="space-y-3">
              <div className="relative pl-4 border-l-2 border-zinc-800 group-hover:border-zinc-700 transition-colors">
                <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-0.5">Como</p>
                <p className="text-zinc-200 text-sm font-medium bg-zinc-800/50 inline-block px-2 py-0.5 rounded border border-zinc-700/50">{story.role}</p>
              </div>
              <div className="relative pl-4 border-l-2 border-zinc-800 group-hover:border-zinc-700 transition-colors">
                <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-0.5">Quiero</p>
                <p className="text-zinc-300 text-sm leading-snug">{story.feature}</p>
              </div>
              <div className="relative pl-4 border-l-2 border-primary/40">
                <p className="text-xs text-primary/70 uppercase font-bold tracking-wider mb-0.5">Para</p>
                <p className="text-zinc-400 text-sm italic leading-snug">{story.benefit}</p>
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="bg-zinc-950/30 p-5 border-t border-zinc-800/60">
             <h4 className="text-[10px] font-black text-zinc-600 uppercase mb-3 flex items-center gap-1.5 tracking-widest">
                <CheckSquare className="w-3 h-3" />
                Acceptance Criteria
             </h4>
             <ul className="space-y-2">
                {story.acceptanceCriteria.slice(0, 3).map((criteria, cIdx) => (
                    <li key={cIdx} className="text-xs text-zinc-400 flex items-start gap-2">
                        <div className="w-1 h-1 rounded-full bg-zinc-600 mt-1.5 shrink-0 group-hover:bg-primary transition-colors" />
                        <span className="line-clamp-2 leading-relaxed">{criteria}</span>
                    </li>
                ))}
                {story.acceptanceCriteria.length > 3 && (
                    <li className="text-xs text-primary font-medium pl-3 pt-1 hover:underline cursor-pointer">
                        + {story.acceptanceCriteria.length - 3} criterios más...
                    </li>
                )}
             </ul>
          </div>
        </div>
      ))}
    </div>
  );
};