# DNA Battle Arena (DNA-CORE.OS)

A cyberpunk-themed auto-battler where unique DNA strings determine your character's stats, appearance, and destiny. Battle against generated opponents, harvest their genetic code, and breed new mutants to create the ultimate specimen.

![DNA Battle Arena Screenshot](https://via.placeholder.com/800x450?text=DNA+Battle+Arena+Preview)

## 🧬 Features

- **Unique DNA Generation**: Every character is generated from a 16-character hex string that dictates stats (HP, ATK, DEF, SPD), visuals (Color, Body Type, Eyes), and rarity.
- **Auto-Battle System**: fast-paced automated combat system where stats and RNG determine the winner.
- **Breeding Mechanics**: Defeat opponents to harvest their DNA, then breed them with your active specimen to inherit traits and mutate stats.
- **Visuals**: Fully responsive cyberpunk UI built with Tailwind CSS, featuring glassmorphism, neon glows, and smooth animations.

## 🛠️ Tech Stack

- **Frontend**: [React](https://react.dev/) (v19)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/dna-battle-arena.git
   cd dna-battle-arena
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

## 🎮 How to Play

1. **Initialization**: On load, a unique random DNA specimen is generated for you.
2. **Engage Arena**: Click the "ENGAGE ARENA" button to scan for a challenger.
3. **Battle**: Watch the auto-battle unfold. Damage is calculated based on ATK vs DEF with critical hit chances.
4. **Result**:
   - **Win**: You harvest the opponent's DNA.
   - **Loss**: You must try again with a new opponent.
5. **Breeding**: If you win, you can choose to "Breed & Synthesize". This combines your current DNA with the opponent's DNA to create a new, potentially stronger character.
6. **Repeat**: Continue the cycle to find rare traits and high stats.

## 📂 Project Structure

- `src/App.tsx`: Main game loop and UI layout.
- `src/types.ts`: TypeScript interfaces for DNA, Stats, and Battle logic.
- `src/utils/dnaUtils.ts`: Core logic for generating, parsing, and breeding DNA strings.
- `src/components/`: Reusable UI components (BattleArena, DNAIntro, CharacterVisual).

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
