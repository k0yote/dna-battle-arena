
import React, { useState, useEffect } from 'react';
import { DNAMon, BattleState } from './types';
import { generateDNA, parseDNA, getRandomName, breedDNA } from './utils/dnaUtils';
import DNAIntro from './components/DNAIntro';
import BattleArena from './components/BattleArena';
import CharacterVisual from './components/CharacterVisual';

const App: React.FC = () => {
  const [player, setPlayer] = useState<DNAMon | null>(null);
  const [opponent, setOpponent] = useState<DNAMon | null>(null);
  const [rewardDna, setRewardDna] = useState<string | null>(null);
  const [gameState, setGameState] = useState<BattleState>(BattleState.IDLE);
  const [winner, setWinner] = useState<string | null>(null);

  useEffect(() => {
    if (!player) {
      setPlayer(parseDNA(generateDNA(), getRandomName()));
    }
  }, [player]);

  const startNewBattle = () => {
    if (!player) return;
    const oDna = generateDNA();
    setOpponent(parseDNA(oDna, getRandomName()));
    setWinner(null);
    setRewardDna(null);
    setGameState(BattleState.DNA_INTRO);
  };

  const handleIntroComplete = () => {
    setGameState(BattleState.BATTLING);
  };

  const handleBattleFinish = (winningName: string) => {
    setWinner(winningName);
    // Reward is generated based on the opponent's strong points + random chance
    setRewardDna(opponent?.dna || generateDNA());
    setGameState(BattleState.RESULT);
  };

  const handleBreeding = () => {
    if (player && rewardDna) {
      setGameState(BattleState.BREEDING);
    }
  };

  const confirmBreeding = () => {
    if (player && rewardDna) {
        const newDna = breedDNA(player.dna, rewardDna);
        setPlayer(parseDNA(newDna, getRandomName()));
        setGameState(BattleState.IDLE);
        setRewardDna(null);
    }
  };

  if (!player) return null;

  return (
    <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center text-slate-100 overflow-x-hidden">
      {/* HUD Header */}
      <header className="w-full py-4 border-b border-indigo-900/30 flex justify-between items-center px-6 md:px-12 bg-slate-900/60 backdrop-blur-md sticky top-0 z-40">
        <div className="flex flex-col">
            <h1 className="text-xl font-black tracking-tighter text-indigo-400">
              DNA<span className="text-white">CORE</span>.OS
            </h1>
            <span className="text-[8px] font-mono-custom text-slate-500 uppercase tracking-widest">Genetic Battle System v5.2</span>
        </div>
        <div className="flex items-center gap-6">
            <div className="hidden md:block text-right">
                <div className="text-[9px] font-mono-custom text-indigo-500 uppercase tracking-widest">Active Specimen</div>
                <div className="text-sm font-bold text-white">{player.name}</div>
            </div>
            <div className="w-12 h-12 rounded-xl border-2 border-indigo-500/30 overflow-hidden bg-black shadow-[0_0_15px_rgba(79,70,229,0.2)]">
                <CharacterVisual mon={player} size={48} />
            </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl flex flex-col p-4 relative">
        {gameState === BattleState.IDLE && (
          <div className="flex flex-col items-center justify-center flex-1 space-y-12 animate-fade-in pt-10">
            <div className="relative group cursor-pointer">
                <div className="absolute inset-0 bg-indigo-500/10 blur-[80px] group-hover:bg-indigo-500/20 transition-all rounded-full"></div>
                <div className="transform transition-transform group-hover:scale-105 duration-700">
                    <CharacterVisual mon={player} size={350} />
                </div>
                <div className="mt-8 text-center">
                    <h2 className="text-4xl font-black uppercase tracking-[0.2em] mb-3 text-white">{player.name}</h2>
                    <div className="inline-flex gap-6 justify-center font-mono-custom text-[11px] text-indigo-300 bg-indigo-900/20 px-6 py-3 rounded-full border border-indigo-500/30 backdrop-blur">
                        <span title="Health Points">HP: <b className="text-white">{player.stats.hp}</b></span>
                        <span title="Attack Power">ATK: <b className="text-white">{player.stats.atk}</b></span>
                        <span title="Defense Grade">DEF: <b className="text-white">{player.stats.def}</b></span>
                        <span title="Action Speed">SPD: <b className="text-white">{player.stats.spd}</b></span>
                    </div>
                </div>
            </div>
            
            <div className="flex flex-col items-center gap-6">
                <button 
                  onClick={startNewBattle}
                  className="group relative px-20 py-6 overflow-hidden rounded-2xl transition-all active:scale-95 shadow-[0_15px_30px_rgba(79,70,229,0.3)] hover:shadow-[0_20px_40px_rgba(79,70,229,0.4)]"
                >
                   <div className="absolute inset-0 bg-indigo-600 group-hover:bg-indigo-500 transition-colors"></div>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                   <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform"></div>
                   <span className="relative text-white font-black text-2xl tracking-[0.3em] uppercase">Engage Arena</span>
                </button>
                <span className="text-xs font-mono-custom text-slate-500 animate-pulse">Scanning for challengers in the digital void...</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl">
                {[
                  { label: 'Genetic Trait', val: player.accessory },
                  { label: 'Morphology', val: player.bodyType },
                  { label: 'Ocular Type', val: player.eyeType },
                  { label: 'Dermal Pattern', val: player.pattern }
                ].map((item, idx) => (
                    <div key={idx} className="bg-slate-900/40 backdrop-blur p-4 rounded-xl border border-white/5 hover:border-indigo-500/30 transition-colors text-center">
                        <div className="text-[10px] text-slate-500 uppercase font-mono-custom mb-1 tracking-widest">{item.label}</div>
                        <div className="text-sm font-bold capitalize text-indigo-200">{item.val}</div>
                    </div>
                ))}
            </div>
          </div>
        )}

        {gameState === BattleState.DNA_INTRO && player && opponent && (
          <DNAIntro 
            player={player} 
            opponent={opponent} 
            onComplete={handleIntroComplete} 
          />
        )}

        {gameState === BattleState.BATTLING && player && opponent && (
          <BattleArena 
            player={player} 
            opponent={opponent} 
            onFinish={handleBattleFinish} 
          />
        )}

        {gameState === BattleState.RESULT && rewardDna && (
          <div className="flex flex-col items-center justify-center flex-1 space-y-12 animate-fade-in py-10">
            <div className="text-center">
                <div className="text-indigo-400 text-xs uppercase tracking-[0.6em] mb-4 font-bold opacity-60">Session Result</div>
                <h2 className={`text-7xl font-black mb-4 tracking-tighter ${winner === player.name ? 'text-emerald-400' : 'text-rose-500'}`}>
                    {winner === player.name ? 'DOMINATED' : 'TERMINATED'}
                </h2>
                <div className="text-slate-500 font-mono-custom text-sm">Target genetic sequence harvested.</div>
            </div>

            <div className="flex flex-col md:flex-row gap-12 items-center justify-center w-full">
                <div className="bg-slate-900/80 p-10 rounded-[2.5rem] border border-indigo-500/20 flex flex-col items-center w-80 shadow-2xl relative">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-[10px] font-bold px-4 py-1 rounded-full text-white uppercase tracking-widest">Original</div>
                    <CharacterVisual mon={player} size={160} />
                    <div className="mt-6 font-black text-xl text-white uppercase tracking-wider">{player.name}</div>
                </div>

                <div className="flex flex-col items-center gap-6">
                    <div className="text-sm font-black text-slate-700 uppercase tracking-[0.5em]">Sequence Merger</div>
                    <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-rose-500 rounded-full"></div>
                </div>

                <div className="bg-slate-900/80 p-10 rounded-[2.5rem] border border-rose-500/20 flex flex-col items-center w-80 shadow-2xl relative">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-rose-500 text-[10px] font-bold px-4 py-1 rounded-full text-white uppercase tracking-widest">Harvested</div>
                    <div className="relative group">
                        <CharacterVisual mon={parseDNA(rewardDna, '??')} size={160} />
                        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center rounded-full border-2 border-rose-500/30 group-hover:opacity-0 transition-opacity">
                            <span className="text-6xl font-black text-rose-500 opacity-50">?</span>
                        </div>
                    </div>
                    <div className="mt-6 font-mono-custom text-rose-400 text-[10px] break-all tracking-tighter text-center">HASH: {rewardDna}</div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
                <button 
                    onClick={handleBreeding}
                    className="flex-1 py-5 bg-white text-black hover:bg-indigo-100 rounded-2xl font-black text-xl transition-all shadow-xl tracking-tighter uppercase"
                >
                    Breed & Synthesize
                </button>
                <button 
                    onClick={() => setGameState(BattleState.IDLE)}
                    className="py-5 px-10 bg-slate-900 hover:bg-slate-800 text-slate-400 rounded-2xl font-bold transition-all border border-slate-800"
                >
                    Dismiss
                </button>
            </div>
          </div>
        )}

        {gameState === BattleState.BREEDING && player && rewardDna && (
            <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-8 overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/30 via-transparent to-transparent"></div>
                
                <div className="flex flex-col items-center mb-16 space-y-4">
                    <h2 className="text-5xl font-black tracking-[0.4em] text-white">GENETIC CROSSOVER</h2>
                    <span className="text-indigo-500 font-mono-custom text-sm animate-pulse uppercase tracking-[0.2em]">Synthesizing New Specimen...</span>
                </div>

                <div className="flex items-center justify-center gap-16 mb-20 w-full max-w-4xl relative">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent z-0"></div>
                    
                    <div className="flex flex-col items-center z-10 bg-slate-950 p-6 rounded-3xl border border-indigo-500/30">
                         <CharacterVisual mon={player} size={150} />
                         <span className="text-[10px] font-mono-custom text-indigo-400 mt-4 font-bold tracking-widest">MATERNAL HOST</span>
                    </div>

                    <div className="text-7xl font-black text-white z-10 animate-pulse">+</div>

                    <div className="flex flex-col items-center z-10 bg-slate-950 p-6 rounded-3xl border border-rose-500/30">
                         <CharacterVisual mon={parseDNA(rewardDna, '??')} size={150} />
                         <span className="text-[10px] font-mono-custom text-rose-400 mt-4 font-bold tracking-widest">PATERNAL DATA</span>
                    </div>
                </div>

                <div className="w-full max-w-2xl bg-slate-900/60 backdrop-blur-xl p-12 rounded-[4rem] border border-white/5 relative shadow-2xl overflow-hidden">
                     {/* DNA Sequence Particles */}
                     <div className="flex justify-between items-center mb-12 relative h-10">
                         {Array.from({length: 12}).map((_, i) => (
                             <div 
                                key={i} 
                                className={`w-3 h-3 rounded-full ${i % 2 === 0 ? 'bg-indigo-500' : 'bg-rose-500'} animate-bounce shadow-[0_0_10px_rgba(255,255,255,0.3)]`} 
                                style={{animationDelay: `${i*0.15}s`, animationDuration: '0.8s'}}
                             ></div>
                         ))}
                         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
                     </div>

                     <div className="space-y-4 text-center mb-12">
                         <p className="text-white font-bold text-lg">RE-SEQUENCING PHASE 2 ACTIVE</p>
                         <p className="text-slate-400 font-mono-custom text-xs max-w-sm mx-auto leading-relaxed uppercase tracking-tighter">
                            Injecting recombinant DNA into neural core. Mutation probability indexed at 8.0%. Visual traits recalculated.
                         </p>
                     </div>

                     <button 
                        onClick={confirmBreeding}
                        className="group relative w-full py-6 overflow-hidden rounded-full transition-all hover:scale-[1.02] active:scale-95 shadow-2xl"
                     >
                        <div className="absolute inset-0 bg-indigo-600"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="relative text-white font-black text-2xl tracking-[0.2em] uppercase">Finalize Specimen</span>
                     </button>
                </div>
            </div>
        )}
      </main>

      <footer className="w-full py-8 text-center border-t border-slate-900 bg-slate-950/80">
        <div className="flex justify-center gap-12 mb-4 opacity-30 grayscale pointer-events-none">
            <span className="text-[10px] font-mono-custom text-white tracking-[0.4em]">DNA-CORE V5.2</span>
            <span className="text-[10px] font-mono-custom text-white tracking-[0.4em]">GENETIC-LOCK: ACTIVE</span>
            <span className="text-[10px] font-mono-custom text-white tracking-[0.4em]">MUTATION: 8.0%</span>
        </div>
        <div className="text-slate-700 text-[8px] font-mono-custom uppercase tracking-widest">
            Experimental Laboratory Environment // Protocol 77-B // (c) 2025 Neo-Life Systems
        </div>
      </footer>
    </div>
  );
};

export default App;
