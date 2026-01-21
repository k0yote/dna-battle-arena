
import React from 'react';
import { DNAMon } from '../types';

interface Props {
  mon: DNAMon;
  isOpponent?: boolean;
  isAttacking?: boolean;
  isHit?: boolean;
  size?: number;
}

const CharacterVisual: React.FC<Props> = ({ mon, isOpponent, isAttacking, isHit, size = 200 }) => {
  const transform = isOpponent ? 'scaleX(-1)' : '';
  const animationClass = isAttacking ? (isOpponent ? '-translate-x-12' : 'translate-x-12') : '';
  const hitClass = isHit ? 'animate-ping brightness-150' : '';
  const rareGlow = mon.isRare ? 'drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]' : '';

  const renderBody = () => {
    switch (mon.bodyType) {
      case 'boxy':
        return <rect x="20" y="30" width="60" height="50" rx="8" fill={mon.color} stroke="#fff" strokeWidth="2" />;
      case 'blob':
        return <path d="M50 20 Q85 20 85 55 Q85 85 50 85 Q15 85 15 55 Q15 20 50 20 Z" fill={mon.color} stroke="#fff" strokeWidth="2" />;
      case 'capsule':
        return <rect x="30" y="25" width="40" height="60" rx="20" fill={mon.color} stroke="#fff" strokeWidth="2" />;
      default: // round
        return <circle cx="50" cy="55" r="35" fill={mon.color} stroke="#fff" strokeWidth="2" />;
    }
  };

  const renderPattern = () => {
    if (mon.pattern === 'none') return null;
    return (
      <mask id={`mask-${mon.id}`}>
        {renderBody()}
      </mask>
    );
  };

  const renderPatternContent = () => {
    switch (mon.pattern) {
      case 'spots':
        return (
          <g mask={`url(#mask-${mon.id})`} opacity="0.4">
            <circle cx="35" cy="40" r="8" fill={mon.secondaryColor} />
            <circle cx="65" cy="70" r="10" fill={mon.secondaryColor} />
            <circle cx="45" cy="75" r="5" fill={mon.secondaryColor} />
          </g>
        );
      case 'stripes':
        return (
          <g mask={`url(#mask-${mon.id})`} opacity="0.3">
            {[0, 1, 2, 3, 4].map(i => (
              <rect key={i} x="0" y={30 + i * 12} width="100" height="4" fill={mon.secondaryColor} transform="rotate(-15 50 50)" />
            ))}
          </g>
        );
      case 'glow':
        return (
          <g mask={`url(#mask-${mon.id})`}>
            <circle cx="50" cy="55" r="25" fill={mon.secondaryColor} opacity="0.4">
              <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3s" repeatCount="indefinite" />
            </circle>
          </g>
        );
      default: return null;
    }
  };

  const renderEyes = () => {
    const eyeY = 45;
    const eyeSize = mon.eyeType === 'cute' ? 7 : 5;
    
    return (
      <g>
        {/* Left Eye */}
        <circle cx="35" cy={eyeY} r={eyeSize} fill="white" />
        {mon.eyeType === 'angry' ? (
          <path d="M30 40 L40 45" stroke="black" strokeWidth="2" />
        ) : (
          <circle cx="35" cy={eyeY} r={eyeSize/2.5} fill="black" />
        )}
        
        {/* Right Eye */}
        <circle cx="65" cy={eyeY} r={eyeSize} fill="white" />
        {mon.eyeType === 'angry' ? (
          <path d="M70 40 L60 45" stroke="black" strokeWidth="2" />
        ) : (
          <circle cx="65" cy={eyeY} r={eyeSize/2.5} fill="black" />
        )}

        {mon.eyeType === 'cool' && (
            <rect x="25" y={eyeY - 2} width="50" height="4" fill="black" opacity="0.6" />
        )}
      </g>
    );
  };

  return (
    <div className={`relative transition-all duration-300 ${animationClass} ${hitClass} ${rareGlow}`} style={{ transform }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <defs>
          {renderPattern()}
        </defs>
        
        {/* Shadow */}
        <ellipse cx="50" cy="85" rx="30" ry="10" fill="rgba(0,0,0,0.3)" />
        
        {/* Accessory Background (Wings) */}
        {mon.accessory === 'Wings' && (
          <g opacity="0.6">
            <path d="M25 45 Q5 20 20 10 Q35 20 25 45" fill={mon.secondaryColor} />
            <path d="M75 45 Q95 20 80 10 Q65 20 75 45" fill={mon.secondaryColor} />
          </g>
        )}

        {/* Base Body */}
        {renderBody()}
        {renderPatternContent()}
        
        {/* Core */}
        <circle cx="50" cy="55" r="12" fill={mon.secondaryColor} opacity="0.5">
            <animate attributeName="r" values="8;14;8" dur="2.5s" repeatCount="indefinite" />
        </circle>

        {renderEyes()}

        {/* Mouth */}
        <path d="M42 68 Q50 74 58 68" stroke="black" fill="none" strokeWidth="2" />

        {/* Accessory Foreground */}
        {mon.accessory === 'Horn' && <path d="M45 25 L50 5 L55 25 Z" fill="#eee" stroke="#666" />}
        {mon.accessory === 'Spikes' && (
            <g fill={mon.secondaryColor} stroke="#fff" strokeWidth="0.5">
                <path d="M30 30 L35 15 L40 32" />
                <path d="M50 25 L55 10 L60 27" />
                <path d="M70 35 L75 20 L80 37" />
            </g>
        )}
        {mon.accessory === 'Crown' && <path d="M35 25 L40 12 L45 22 L50 12 L55 22 L60 12 L65 25 Z" fill="#FFD700" stroke="#B8860B" />}
        {mon.accessory === 'Aura' && (
            <circle cx="50" cy="55" r="42" fill="none" stroke={mon.secondaryColor} strokeWidth="1" strokeDasharray="4 4" opacity="0.6">
                <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="10s" repeatCount="indefinite" />
            </circle>
        )}
      </svg>
    </div>
  );
};

export default CharacterVisual;
