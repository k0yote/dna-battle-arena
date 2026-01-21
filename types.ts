
export interface DNAStats {
  hp: number;
  atk: number;
  def: number;
  spd: number;
  lck: number;
}

export interface DNAMon {
  id: string;
  name: string;
  dna: string; // 16-char hex string
  stats: DNAStats;
  color: string;
  secondaryColor: string;
  accessory: string;
  bodyType: 'round' | 'boxy' | 'blob' | 'capsule';
  eyeType: 'default' | 'angry' | 'cute' | 'cool';
  pattern: 'none' | 'spots' | 'stripes' | 'glow';
  isRare: boolean;
}

export interface BattleLog {
  turn: number;
  attacker: string;
  damage: number;
  message: string;
  isCritical: boolean;
}

export enum BattleState {
  IDLE = 'IDLE',
  DNA_INTRO = 'DNA_INTRO',
  BATTLING = 'BATTLING',
  RESULT = 'RESULT',
  BREEDING = 'BREEDING'
}
