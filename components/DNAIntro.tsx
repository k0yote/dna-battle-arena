
import React, { useEffect, useState } from 'react';
import { DNAMon } from '../types';

interface Props {
  player: DNAMon;
  opponent: DNAMon;
  onComplete: () => void;
}

const DNAIntro: React.FC<Props> = ({ player, opponent, onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 1000);
          return 100;
        }
        return p + 2;
      });
    }, 40);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-8 overflow-hidden">
        {/* Grid Background Effect */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        </div>

        <h2 className="text-3xl font-bold mb-12 text-indigo-400 tracking-widest uppercase">DNA Synchro Sequence</h2>

        <div className="flex w-full max-w-5xl justify-between items-center relative gap-4">
            {/* Player DNA */}
            <div className="flex-1 flex flex-col items-center">
                <div className="text-xl font-bold text-white mb-4">{player.name}</div>
                <div className="bg-slate-900/80 p-6 rounded-xl border border-indigo-500/30 w-full">
                    <div className="flex justify-between items-end h-32 gap-1 mb-4">
                        {player.dna.split('').map((char, i) => (
                            <div 
                                key={i} 
                                className="w-full bg-indigo-500 dna-bar"
                                style={{ 
                                    height: `${(parseInt(char, 16) / 15) * 100}%`,
                                    animationDelay: `${i * 0.1}s`,
                                    opacity: i/16 < progress/100 ? 1 : 0.1
                                }}
                            />
                        ))}
                    </div>
                    <div className="font-mono-custom text-xs text-indigo-300 break-all">
                        {player.dna.split('').map((c, i) => (
                             <span key={i} className={i/16 < progress/100 ? 'text-indigo-400 font-bold' : 'text-slate-700'}>
                                 {c}
                             </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* VS Badge */}
            <div className="mx-4 flex flex-col items-center justify-center">
                <div className="text-6xl font-black text-white/10 italic">VS</div>
                <div className="w-16 h-16 rounded-full border-4 border-indigo-500 flex items-center justify-center bg-slate-900 z-10">
                    <span className="text-xl font-bold text-white">{Math.floor(progress)}%</span>
                </div>
                <div className="w-0.5 h-32 bg-indigo-500/20 absolute"></div>
            </div>

            {/* Opponent DNA */}
            <div className="flex-1 flex flex-col items-center">
                <div className="text-xl font-bold text-rose-500 mb-4">{opponent.name}</div>
                <div className="bg-slate-900/80 p-6 rounded-xl border border-rose-500/30 w-full">
                    <div className="flex justify-between items-end h-32 gap-1 mb-4">
                        {opponent.dna.split('').map((char, i) => (
                            <div 
                                key={i} 
                                className="w-full bg-rose-500 dna-bar"
                                style={{ 
                                    height: `${(parseInt(char, 16) / 15) * 100}%`,
                                    animationDelay: `${i * 0.1}s`,
                                    opacity: i/16 < progress/100 ? 1 : 0.1
                                }}
                            />
                        ))}
                    </div>
                    <div className="font-mono-custom text-xs text-rose-300 break-all text-right">
                        {opponent.dna.split('').map((c, i) => (
                             <span key={i} className={i/16 < progress/100 ? 'text-rose-400 font-bold' : 'text-slate-700'}>
                                 {c}
                             </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-16 w-full max-w-2xl h-2 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-rose-500 transition-all" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="mt-4 font-mono-custom text-slate-500 animate-pulse uppercase tracking-tighter">
            Analyzing Phenotype Patterns...
        </div>
    </div>
  );
};

export default DNAIntro;
