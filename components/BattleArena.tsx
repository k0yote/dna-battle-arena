
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { DNAMon, BattleLog } from '../types';
import CharacterVisual from './CharacterVisual';
import { generateBattleCommentary } from '../services/geminiService';

interface Props {
  player: DNAMon;
  opponent: DNAMon;
  onFinish: (winner: string) => void;
}

const BattleArena: React.FC<Props> = ({ player, opponent, onFinish }) => {
  const [playerHp, setPlayerHp] = useState(player.stats.hp);
  const [opponentHp, setOpponentHp] = useState(opponent.stats.hp);
  const [logs, setLogs] = useState<BattleLog[]>([]);
  const [currentTurn, setCurrentTurn] = useState<'PLAYER' | 'OPPONENT'>('PLAYER');
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHit, setIsHit] = useState({ player: false, opponent: false });
  const [commentary, setCommentary] = useState("Synchronizing Battle Matrix...");
  const [lastDamage, setLastDamage] = useState<{ amount: number, x: number, y: number } | null>(null);
  const logEndRef = useRef<HTMLDivElement>(null);

  // Speed check for first turn
  useEffect(() => {
    if (logs.length === 0) {
      const first = player.stats.spd >= opponent.stats.spd ? 'PLAYER' : 'OPPONENT';
      setCurrentTurn(first);
      setCommentary(`${first === 'PLAYER' ? player.name : opponent.name} takes initiative!`);
    }
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const executeTurn = useCallback(async () => {
    if (playerHp <= 0 || opponentHp <= 0 || isAnimating) return;

    setIsAnimating(true);
    const attacker = currentTurn === 'PLAYER' ? player : opponent;
    const defender = currentTurn === 'PLAYER' ? opponent : player;

    // Accuracy Check
    const hitChance = 0.9 + (attacker.stats.spd - defender.stats.spd) * 0.01;
    const isMiss = Math.random() > Math.min(0.95, Math.max(0.6, hitChance));

    let damage = 0;
    let crit = false;
    let message = "";

    if (isMiss) {
      message = `${attacker.name}'s attack missed!`;
    } else {
      // Balanced Damage Formula
      // (Attack power) - (Reduced defense) + random variance
      const rawDmg = attacker.stats.atk - (defender.stats.def * 0.5);
      crit = Math.random() * 100 < attacker.stats.lck;
      damage = Math.max(10, Math.floor(rawDmg * (crit ? 1.6 : 1) + (Math.random() * 8)));
      message = `${attacker.name} strikes for ${damage} damage! ${crit ? 'CRITICAL HIT!' : ''}`;
    }

    // Animation updates
    if (currentTurn === 'PLAYER') {
        if (!isMiss) {
          setIsHit({ player: false, opponent: true });
          setOpponentHp(prev => Math.max(0, prev - damage));
          setLastDamage({ amount: damage, x: 75, y: 40 });
        }
    } else {
        if (!isMiss) {
          setIsHit({ player: true, opponent: false });
          setPlayerHp(prev => Math.max(0, prev - damage));
          setLastDamage({ amount: damage, x: 25, y: 40 });
        }
    }

    const newLog: BattleLog = {
      turn: logs.length + 1,
      attacker: attacker.name,
      damage,
      message,
      isCritical: crit
    };

    setLogs(prev => [...prev, newLog]);

    // Async Commentary
    generateBattleCommentary(player, opponent, message).then(setCommentary);

    setTimeout(() => {
      setIsHit({ player: false, opponent: false });
      setLastDamage(null);
      setIsAnimating(false);
      
      if (currentTurn === 'PLAYER' && opponentHp - damage <= 0 && !isMiss) {
        onFinish(player.name);
      } else if (currentTurn === 'OPPONENT' && playerHp - damage <= 0 && !isMiss) {
        onFinish(opponent.name);
      } else {
        setCurrentTurn(currentTurn === 'PLAYER' ? 'OPPONENT' : 'PLAYER');
      }
    }, 900);
  }, [player, opponent, playerHp, opponentHp, currentTurn, isAnimating, logs, onFinish]);

  // Auto-battle loop
  useEffect(() => {
    const timer = setTimeout(() => {
        if (!isAnimating && playerHp > 0 && opponentHp > 0) {
            executeTurn();
        }
    }, 1300);
    return () => clearTimeout(timer);
  }, [executeTurn, isAnimating, playerHp, opponentHp]);

  return (
    <div className="w-full h-full flex flex-col p-4 md:p-8 bg-slate-900/90 border-x border-indigo-500/20 rounded-xl">
      
      {/* Commentary Bar */}
      <div className="bg-indigo-600/10 border border-indigo-400/30 p-4 rounded-xl text-center mb-8 min-h-[4rem] flex items-center justify-center shadow-[inset_0_0_20px_rgba(79,70,229,0.1)]">
         <span className="text-indigo-200 font-mono-custom text-sm md:text-base leading-relaxed">
            {commentary}
         </span>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-12 flex-1 relative min-h-[300px]">
        
        {/* Floating Damage Number */}
        {lastDamage && (
            <div 
              className="absolute z-50 pointer-events-none text-3xl font-black text-rose-500 animate-bounce transition-all"
              style={{ left: `${lastDamage.x}%`, top: `${lastDamage.y}%` }}
            >
              -{lastDamage.amount}
            </div>
        )}

        {/* Player Side */}
        <div className="flex flex-col items-center">
            <div className={`transition-all duration-300 ${currentTurn === 'PLAYER' ? 'scale-110 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'opacity-80 scale-95'}`}>
                <CharacterVisual mon={player} isAttacking={currentTurn === 'PLAYER' && isAnimating} isHit={isHit.player} size={220} />
            </div>
            <div className="mt-6 w-72 bg-slate-950/80 p-4 rounded-2xl border border-indigo-500/20">
                <div className="flex justify-between items-end mb-2">
                    <span className="text-lg font-bold text-white uppercase tracking-wider">{player.name}</span>
                    <span className="text-xs font-mono-custom text-indigo-400">{playerHp} HP</span>
                </div>
                <div className="h-4 bg-slate-800 rounded-full overflow-hidden border border-slate-700 shadow-inner">
                    <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-500" style={{ width: `${(playerHp / player.stats.hp) * 100}%` }}></div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] font-mono-custom uppercase text-slate-400">
                    <div className="bg-slate-900 px-2 py-1 rounded">ATK: <span className="text-white">{player.stats.atk}</span></div>
                    <div className="bg-slate-900 px-2 py-1 rounded">DEF: <span className="text-white">{player.stats.def}</span></div>
                    <div className="bg-slate-900 px-2 py-1 rounded">SPD: <span className="text-white">{player.stats.spd}</span></div>
                    <div className="bg-slate-900 px-2 py-1 rounded">LCK: <span className="text-white">{player.stats.lck}</span></div>
                </div>
            </div>
        </div>

        {/* VS Indicator */}
        <div className="flex flex-col items-center">
            <div className="text-5xl font-black italic text-slate-800 tracking-tighter">VERSUS</div>
            <div className="h-24 w-0.5 bg-gradient-to-b from-transparent via-indigo-500/50 to-transparent my-4"></div>
            <div className="px-6 py-2 bg-slate-950 border border-indigo-500/30 rounded-full text-sm font-bold text-indigo-400 shadow-[0_0_15px_rgba(79,70,229,0.2)]">
                ROUND {logs.length + 1}
            </div>
        </div>

        {/* Opponent Side */}
        <div className="flex flex-col items-center">
            <div className={`transition-all duration-300 ${currentTurn === 'OPPONENT' ? 'scale-110 drop-shadow-[0_0_15px_rgba(244,63,94,0.5)]' : 'opacity-80 scale-95'}`}>
                <CharacterVisual mon={opponent} isOpponent isAttacking={currentTurn === 'OPPONENT' && isAnimating} isHit={isHit.opponent} size={220} />
            </div>
            <div className="mt-6 w-72 bg-slate-950/80 p-4 rounded-2xl border border-rose-500/20">
                <div className="flex justify-between items-end mb-2">
                    <span className="text-lg font-bold text-white uppercase tracking-wider">{opponent.name}</span>
                    <span className="text-xs font-mono-custom text-rose-400">{opponentHp} HP</span>
                </div>
                <div className="h-4 bg-slate-800 rounded-full overflow-hidden border border-slate-700 shadow-inner">
                    <div className="h-full bg-gradient-to-r from-rose-600 to-rose-400 transition-all duration-500" style={{ width: `${(opponentHp / opponent.stats.hp) * 100}%` }}></div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] font-mono-custom uppercase text-slate-400 text-right">
                    <div className="bg-slate-900 px-2 py-1 rounded"><span className="text-white">{opponent.stats.atk}</span> :ATK</div>
                    <div className="bg-slate-900 px-2 py-1 rounded"><span className="text-white">{opponent.stats.def}</span> :DEF</div>
                    <div className="bg-slate-900 px-2 py-1 rounded"><span className="text-white">{opponent.stats.spd}</span> :SPD</div>
                    <div className="bg-slate-900 px-2 py-1 rounded"><span className="text-white">{opponent.stats.lck}</span> :LCK</div>
                </div>
            </div>
        </div>

      </div>

      {/* Battle Log */}
      <div className="mt-12 bg-black/40 border border-slate-800 rounded-2xl p-6 h-48 overflow-y-auto font-mono-custom text-xs scrollbar-hide">
         <div className="text-slate-500 mb-3 border-b border-slate-800/50 pb-2 sticky top-0 bg-slate-900/95 flex justify-between">
            <span>COMBAT LOG INTERFACE</span>
            <span className="animate-pulse text-indigo-500">SYSTEM ACTIVE</span>
         </div>
         {logs.map((log, i) => (
            <div key={i} className={`mb-2 py-1 border-l-2 pl-3 transition-all ${log.isCritical ? 'border-amber-500 bg-amber-500/5 text-amber-200' : log.damage === 0 ? 'border-slate-600 text-slate-500' : 'border-indigo-500 text-slate-300'}`}>
                <span className="opacity-40">[{log.turn}]</span> {log.message}
            </div>
         ))}
         {logs.length === 0 && <div className="text-slate-700 italic text-center py-4">Waiting for synchronization pulse...</div>}
         <div ref={logEndRef} />
      </div>

    </div>
  );
};

export default BattleArena;
