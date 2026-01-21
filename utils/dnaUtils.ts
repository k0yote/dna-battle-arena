
import { DNAStats, DNAMon } from '../types';

export const generateDNA = (): string => {
  return Array.from({ length: 16 }, () => 
    Math.floor(Math.random() * 16).toString(16)
  ).join('').toUpperCase();
};

export const breedDNA = (parentA: string, parentB: string): string => {
  let childDNA = "";
  const mutationRate = 0.08; // 8% chance per character for a new mutation

  for (let i = 0; i < 16; i++) {
    if (Math.random() < mutationRate) {
      childDNA += Math.floor(Math.random() * 16).toString(16).toUpperCase();
    } else {
      // 50/50 chance to inherit from either parent
      childDNA += Math.random() > 0.5 ? parentA[i] : parentB[i];
    }
  }
  return childDNA;
};

export const parseDNA = (dna: string, name: string): DNAMon => {
  const segments = dna.match(/.{1}/g) || [];
  const vals = segments.map(s => parseInt(s, 16));

  // Stats (Indices 0-4)
  // HP: Base 200 + value * 15 (Max ~425)
  // ATK: Base 30 + value * 4 (Max ~90)
  // DEF: Base 20 + value * 3 (Max ~65)
  // SPD: Base 10 + value * 3 (Max ~55)
  // LCK: Base 0 + value * 2 (Max 30)
  const stats: DNAStats = {
    hp: 200 + vals[0] * 15,
    atk: 30 + vals[1] * 4,
    def: 20 + vals[2] * 3,
    spd: 10 + vals[3] * 3,
    lck: vals[4] * 2,
  };

  // Primary Color (Indices 5-7)
  const r1 = (vals[5] * 17).toString(16).padStart(2, '0');
  const g1 = (vals[6] * 17).toString(16).padStart(2, '0');
  const b1 = (vals[7] * 17).toString(16).padStart(2, '0');
  const color = `#${r1}${g1}${b1}`;

  // Visual Traits
  const bodyTypes: DNAMon['bodyType'][] = ['round', 'boxy', 'blob', 'capsule'];
  const bodyType = bodyTypes[vals[8] % bodyTypes.length];

  const eyeTypes: DNAMon['eyeType'][] = ['default', 'angry', 'cute', 'cool'];
  const eyeType = eyeTypes[vals[9] % eyeTypes.length];

  const patterns: DNAMon['pattern'][] = ['none', 'spots', 'stripes', 'glow'];
  const pattern = patterns[vals[10] % patterns.length];

  // Secondary Color (Indices 11-13)
  const r2 = (vals[11] * 17).toString(16).padStart(2, '0');
  const g2 = (vals[12] * 17).toString(16).padStart(2, '0');
  const b2 = (vals[13] * 17).toString(16).padStart(2, '0');
  const secondaryColor = `#${r2}${g2}${b2}`;

  const accessoryList = ['Horn', 'Wings', 'Spikes', 'Aura', 'Crown', 'None'];
  const accessory = accessoryList[vals[14] % accessoryList.length];

  const isRare = vals[15] >= 14; // E or F makes it rare

  return {
    id: Math.random().toString(36).substr(2, 9),
    name,
    dna,
    stats,
    color,
    secondaryColor,
    accessory,
    bodyType,
    eyeType,
    pattern,
    isRare
  };
};

export const getRandomName = () => {
  const prefixes = ['Neo', 'Cyber', 'Bio', 'Nano', 'Void', 'Proto', 'Giga', 'Mega', 'Zeno', 'Aero', 'Volt', 'Pico'];
  const suffixes = ['tron', 'zoid', 'core', 'plasm', 'mite', 'rex', 'shade', 'nox', 'link', 'form', 'pulse', 'byte'];
  return prefixes[Math.floor(Math.random() * prefixes.length)] + 
         suffixes[Math.floor(Math.random() * suffixes.length)];
};
