import React from 'react';
import type { ServiceIconKey } from '../data/siteData';

/**
 * Large architectural circular slewing-ring degree dial inspired by crane rotation geometry.
 */
export const CraneRotationDial: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="210" cy="210" r="196" stroke="#BCBD8B" strokeOpacity="0.24" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="210" cy="210" r="168" stroke="#717744" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="210" cy="210" r="118" stroke="#BCBD8B" strokeOpacity="0.18" strokeWidth="1" />
      <path d="M210 14 A196 196 0 0 1 398 156" stroke="#99120B" strokeWidth="2" strokeOpacity="0.85" />
      <path d="M210 42 A168 168 0 0 1 348 114" stroke="#BCBD8B" strokeWidth="1.5" strokeOpacity="0.6" />
      {ticks.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const inner = deg % 30 === 0 ? 156 : 163;
        const outer = 168;
        const x1 = 210 + inner * Math.cos(rad);
        const y1 = 210 + inner * Math.sin(rad);
        const x2 = 210 + outer * Math.cos(rad);
        const y2 = 210 + outer * Math.sin(rad);
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={deg % 90 === 0 ? '#BCBD8B' : '#717744'}
            strokeWidth={deg % 30 === 0 ? '1.5' : '0.8'}
            strokeOpacity={deg % 30 === 0 ? '0.8' : '0.45'}
          />
        );
      })}
      {/* Crosshair axis */}
      <line x1="210" y1="68" x2="210" y2="352" stroke="#BCBD8B" strokeOpacity="0.14" strokeWidth="1" />
      <line x1="68" y1="210" x2="352" y2="210" stroke="#BCBD8B" strokeOpacity="0.14" strokeWidth="1" />
      {/* Boom elevation schematic vector */}
      <line x1="210" y1="210" x2="340" y2="86" stroke="#BCBD8B" strokeOpacity="0.7" strokeWidth="1.5" />
      <circle cx="210" cy="210" r="6" fill="#021202" stroke="#BCBD8B" strokeWidth="1.5" />
      <circle cx="340" cy="86" r="4" fill="#99120B" />
    </svg>
  );
};

/**
 * Vertical hoisting cable and sheave block architectural graphic.
 */
export const LiftingCableGraphic: React.FC<{ className?: string; light?: boolean }> = ({
  className = '',
  light = false,
}) => {
  const strokeMain = light ? '#717744' : '#BCBD8B';
  return (
    <svg viewBox="0 0 80 280" fill="none" aria-hidden="true" className={className}>
      <line x1="34" y1="0" x2="34" y2="176" stroke={strokeMain} strokeOpacity="0.55" strokeWidth="1.2" />
      <line x1="46" y1="0" x2="46" y2="176" stroke={strokeMain} strokeOpacity="0.55" strokeWidth="1.2" />
      <line x1="40" y1="0" x2="40" y2="176" stroke={strokeMain} strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 5" />
      {/* Sheave block housing */}
      <rect x="24" y="176" width="32" height="38" stroke={strokeMain} strokeWidth="1.4" fill="none" />
      <circle cx="40" cy="195" r="8" stroke="#99120B" strokeWidth="1.5" />
      <circle cx="40" cy="195" r="2.5" fill={strokeMain} />
      {/* Hook stem & curve */}
      <line x1="40" y1="214" x2="40" y2="226" stroke={strokeMain} strokeWidth="1.5" />
      <path
        d="M40 226 C40 236, 54 238, 54 250 C54 261, 45 268, 36 266 C29 264, 26 258, 28 251"
        stroke={strokeMain}
        strokeWidth="2"
        strokeLinecap="square"
      />
      {/* Measurement tick marks */}
      <line x1="12" y1="40" x2="22" y2="40" stroke={strokeMain} strokeOpacity="0.4" strokeWidth="1" />
      <line x1="12" y1="100" x2="22" y2="100" stroke={strokeMain} strokeOpacity="0.4" strokeWidth="1" />
      <line x1="12" y1="160" x2="22" y2="160" stroke={strokeMain} strokeOpacity="0.4" strokeWidth="1" />
    </svg>
  );
};

/**
 * Architectural engineering blueprint diagram for Safety & Lift Planning sections.
 */
export const LiftBlueprintDiagram: React.FC<{ activeStep?: number; className?: string }> = ({
  activeStep = 0,
  className = '',
}) => {
  return (
    <svg viewBox="0 0 560 360" fill="none" aria-hidden="true" className={className}>
      {/* Background drafting grid border */}
      <rect x="12" y="12" width="536" height="336" stroke="#717744" strokeOpacity="0.35" strokeWidth="1" />
      <line x1="12" y1="296" x2="548" y2="296" stroke="#021202" strokeOpacity="0.4" strokeWidth="1.2" />

      {/* Radius arc curves */}
      <path d="M130 278 A220 220 0 0 1 312 88" stroke="#717744" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="5 5" />
      <path d="M130 278 A290 290 0 0 1 398 54" stroke="#BCBD8B" strokeOpacity="0.65" strokeWidth="1" strokeDasharray="3 5" />

      {/* Crane base chassis & outriggers */}
      <rect x="64" y="252" width="128" height="24" stroke="#021202" strokeWidth="1.5" fill="#EFF1ED" />
      <rect x="86" y="232" width="46" height="20" stroke="#021202" strokeWidth="1.3" fill="#E3E6DE" />
      {/* Outrigger legs */}
      <line x1="64" y1="276" x2="48" y2="296" stroke="#021202" strokeWidth="1.6" />
      <line x1="192" y1="276" x2="210" y2="296" stroke="#021202" strokeWidth="1.6" />
      <rect x="34" y="292" width="28" height="4" fill="#99120B" />
      <rect x="196" y="292" width="28" height="4" fill="#99120B" />

      {/* Counterweight */}
      <rect x="52" y="230" width="28" height="22" fill="#717744" fillOpacity="0.3" stroke="#021202" strokeWidth="1.2" />

      {/* Diagonal Boom */}
      <line x1="126" y1="240" x2="386" y2="62" stroke="#021202" strokeWidth="8" strokeLinecap="square" />
      <line x1="126" y1="240" x2="386" y2="62" stroke="#BCBD8B" strokeWidth="1.5" strokeDasharray="8 6" />
      {/* Hydraulic Luffing Cylinder */}
      <line x1="158" y1="250" x2="226" y2="172" stroke="#717744" strokeWidth="3" />

      {/* Hoist Wire & Hook */}
      <line x1="386" y1="62" x2="386" y2="178" stroke="#021202" strokeWidth="1.4" />
      <line x1="392" y1="62" x2="392" y2="178" stroke="#021202" strokeWidth="1.4" />
      <rect x="380" y="178" width="18" height="16" fill="#021202" />

      {/* Spreader Bar & Suspended Structural Load */}
      <line x1="389" y1="194" x2="338" y2="222" stroke="#717744" strokeWidth="1.4" />
      <line x1="389" y1="194" x2="440" y2="222" stroke="#717744" strokeWidth="1.4" />
      <line x1="334" y1="222" x2="444" y2="222" stroke="#99120B" strokeWidth="2.5" />
      <line x1="344" y1="222" x2="344" y2="246" stroke="#021202" strokeWidth="1.2" />
      <line x1="434" y1="222" x2="434" y2="246" stroke="#021202" strokeWidth="1.2" />
      <rect x="330" y="246" width="118" height="28" stroke="#021202" strokeWidth="1.5" fill="#BCBD8B" fillOpacity="0.28" />
      {/* Centre of gravity crosshair on load */}
      <circle cx="389" cy="260" r="6" stroke="#99120B" strokeWidth="1.2" />
      <line x1="389" y1="250" x2="389" y2="270" stroke="#99120B" strokeWidth="1" />
      <line x1="379" y1="260" x2="399" y2="260" stroke="#99120B" strokeWidth="1" />

      {/* Dimension Measurement Lines */}
      {/* Working Radius */}
      <line x1="126" y1="316" x2="389" y2="316" stroke="#717744" strokeWidth="1" />
      <line x1="126" y1="308" x2="126" y2="324" stroke="#717744" strokeWidth="1" />
      <line x1="389" y1="308" x2="389" y2="324" stroke="#717744" strokeWidth="1" />
      <text x="258" y="332" textAnchor="middle" fill="#021202" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        WORKING RADIUS (R)
      </text>

      {/* Hook Height */}
      <line x1="494" y1="62" x2="494" y2="296" stroke="#717744" strokeWidth="1" />
      <line x1="486" y1="62" x2="502" y2="62" stroke="#717744" strokeWidth="1" />
      <line x1="486" y1="296" x2="502" y2="296" stroke="#717744" strokeWidth="1" />
      <text
        x="512"
        y="179"
        textAnchor="middle"
        fill="#021202"
        fontSize="10"
        fontFamily="IBM Plex Mono, monospace"
        transform="rotate(90 512 179)"
      >
        HOOK ELEVATION (H)
      </text>

      {/* Active Node Highlights */}
      {[
        { x: 389, y: 260, label: '01 LOAD & COG' },
        { x: 48, y: 294, label: '02 GROUND BEARING' },
        { x: 256, y: 150, label: '03 BOOM & CAPACITY' },
        { x: 386, y: 120, label: '04 LIFT ENVELOPE' },
        { x: 112, y: 242, label: '05 TEAM SIGNALLING' },
        { x: 389, y: 222, label: '06 RIGGING SAFETY' },
      ].map((pt, idx) => {
        const isCurrent = activeStep === idx;
        return (
          <g key={pt.label}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={isCurrent ? 10 : 5}
              fill={isCurrent ? '#99120B' : '#717744'}
              fillOpacity={isCurrent ? 0.2 : 0.15}
              stroke={isCurrent ? '#99120B' : '#717744'}
              strokeWidth={isCurrent ? 1.8 : 1}
            />
            <circle cx={pt.x} cy={pt.y} r="2.5" fill={isCurrent ? '#99120B' : '#021202'} />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Crisp architectural equipment elevation silhouettes for Section 4 & Equipment Page.
 */
export const EquipmentSilhouette: React.FC<{
  type: 'mobile' | 'crawler' | 'tower' | 'heavy-rigging' | 'industrial' | 'site-support';
  className?: string;
}> = ({ type, className = '' }) => {
  switch (type) {
    case 'mobile':
      return (
        <svg viewBox="0 0 240 120" fill="none" aria-hidden="true" className={className}>
          <line x1="16" y1="104" x2="224" y2="104" stroke="#717744" strokeWidth="1" strokeDasharray="3 4" />
          <rect x="34" y="76" width="112" height="16" stroke="#BCBD8B" strokeWidth="1.4" />
          <rect x="118" y="62" width="26" height="14" stroke="#BCBD8B" strokeWidth="1.2" />
          <circle cx="52" cy="96" r="7" stroke="#BCBD8B" strokeWidth="1.4" />
          <circle cx="72" cy="96" r="7" stroke="#BCBD8B" strokeWidth="1.4" />
          <circle cx="110" cy="96" r="7" stroke="#BCBD8B" strokeWidth="1.4" />
          <circle cx="132" cy="96" r="7" stroke="#BCBD8B" strokeWidth="1.4" />
          <line x1="76" y1="74" x2="196" y2="18" stroke="#EFF1ED" strokeWidth="4" />
          <line x1="196" y1="18" x2="196" y2="66" stroke="#BCBD8B" strokeWidth="1.2" />
          <rect x="191" y="66" width="10" height="8" fill="#99120B" />
        </svg>
      );
    case 'crawler':
      return (
        <svg viewBox="0 0 240 120" fill="none" aria-hidden="true" className={className}>
          <line x1="16" y1="104" x2="224" y2="104" stroke="#717744" strokeWidth="1" strokeDasharray="3 4" />
          <rect x="44" y="86" width="84" height="16" rx="8" stroke="#BCBD8B" strokeWidth="1.5" />
          <rect x="58" y="66" width="54" height="20" stroke="#BCBD8B" strokeWidth="1.3" />
          <polygon points="88,66 184,14 192,22 104,68" stroke="#EFF1ED" strokeWidth="1.3" />
          <line x1="112" y1="54" x2="128" y2="60" stroke="#717744" strokeWidth="1" />
          <line x1="138" y1="40" x2="152" y2="46" stroke="#717744" strokeWidth="1" />
          <line x1="164" y1="26" x2="176" y2="32" stroke="#717744" strokeWidth="1" />
          <line x1="188" y1="18" x2="188" y2="72" stroke="#BCBD8B" strokeWidth="1.2" />
          <rect x="183" y="72" width="10" height="8" fill="#99120B" />
        </svg>
      );
    case 'tower':
      return (
        <svg viewBox="0 0 240 120" fill="none" aria-hidden="true" className={className}>
          <line x1="16" y1="106" x2="224" y2="106" stroke="#717744" strokeWidth="1" strokeDasharray="3 4" />
          <rect x="86" y="28" width="14" height="78" stroke="#BCBD8B" strokeWidth="1.3" />
          <line x1="86" y1="46" x2="100" y2="62" stroke="#717744" strokeWidth="1" />
          <line x1="100" y1="62" x2="86" y2="78" stroke="#717744" strokeWidth="1" />
          <line x1="86" y1="78" x2="100" y2="94" stroke="#717744" strokeWidth="1" />
          <polygon points="93,10 42,28 206,28" stroke="#EFF1ED" strokeWidth="1.3" />
          <rect x="46" y="28" width="20" height="10" fill="#717744" />
          <line x1="172" y1="28" x2="172" y2="72" stroke="#BCBD8B" strokeWidth="1.2" />
          <rect x="167" y="72" width="10" height="8" fill="#99120B" />
        </svg>
      );
    case 'heavy-rigging':
      return (
        <svg viewBox="0 0 240 120" fill="none" aria-hidden="true" className={className}>
          <line x1="116" y1="6" x2="116" y2="34" stroke="#BCBD8B" strokeWidth="1.4" />
          <line x1="124" y1="6" x2="124" y2="34" stroke="#BCBD8B" strokeWidth="1.4" />
          <rect x="110" y="34" width="20" height="16" stroke="#EFF1ED" strokeWidth="1.4" />
          <line x1="120" y1="50" x2="62" y2="74" stroke="#BCBD8B" strokeWidth="1.3" />
          <line x1="120" y1="50" x2="178" y2="74" stroke="#BCBD8B" strokeWidth="1.3" />
          <line x1="56" y1="74" x2="184" y2="74" stroke="#99120B" strokeWidth="3" />
          <line x1="72" y1="74" x2="72" y2="90" stroke="#BCBD8B" strokeWidth="1.3" />
          <line x1="168" y1="74" x2="168" y2="90" stroke="#BCBD8B" strokeWidth="1.3" />
          <rect x="60" y="90" width="120" height="20" stroke="#EFF1ED" strokeWidth="1.4" />
        </svg>
      );
    case 'industrial':
      return (
        <svg viewBox="0 0 240 120" fill="none" aria-hidden="true" className={className}>
          <line x1="16" y1="18" x2="224" y2="18" stroke="#717744" strokeWidth="1.2" />
          <line x1="16" y1="104" x2="224" y2="104" stroke="#717744" strokeWidth="1" strokeDasharray="3 4" />
          <rect x="44" y="76" width="66" height="18" stroke="#BCBD8B" strokeWidth="1.4" />
          <circle cx="58" cy="98" r="6" stroke="#BCBD8B" strokeWidth="1.3" />
          <circle cx="96" cy="98" r="6" stroke="#BCBD8B" strokeWidth="1.3" />
          <line x1="88" y1="76" x2="168" y2="34" stroke="#EFF1ED" strokeWidth="3.5" />
          <line x1="168" y1="34" x2="168" y2="66" stroke="#BCBD8B" strokeWidth="1.2" />
          <rect x="148" y="66" width="40" height="24" stroke="#99120B" strokeWidth="1.4" />
        </svg>
      );
    case 'site-support':
    default:
      return (
        <svg viewBox="0 0 240 120" fill="none" aria-hidden="true" className={className}>
          <line x1="16" y1="104" x2="224" y2="104" stroke="#717744" strokeWidth="1" strokeDasharray="3 4" />
          <rect x="28" y="54" width="64" height="50" stroke="#717744" strokeWidth="1.2" />
          <line x1="28" y1="78" x2="92" y2="78" stroke="#717744" strokeWidth="1" />
          <rect x="128" y="80" width="76" height="14" stroke="#BCBD8B" strokeWidth="1.4" />
          <circle cx="144" cy="98" r="6" stroke="#BCBD8B" strokeWidth="1.3" />
          <circle cx="188" cy="98" r="6" stroke="#BCBD8B" strokeWidth="1.3" />
          <line x1="158" y1="80" x2="96" y2="24" stroke="#EFF1ED" strokeWidth="3.5" />
          <line x1="96" y1="24" x2="96" y2="44" stroke="#BCBD8B" strokeWidth="1.2" />
          <line x1="68" y1="44" x2="124" y2="44" stroke="#99120B" strokeWidth="2.5" />
        </svg>
      );
  }
};

/**
 * 8 bespoke thin-line industrial engineering icons for Core Lifting Capabilities.
 */
export const ServiceLineIcon: React.FC<{ iconKey: ServiceIconKey; className?: string }> = ({
  iconKey,
  className = 'w-6 h-6',
}) => {
  const props = {
    viewBox: '0 0 28 28',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'square' as const,
    strokeLinejoin: 'miter' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (iconKey) {
    case 'construction-materials':
      return (
        <svg {...props}>
          <line x1="14" y1="2" x2="14" y2="9" />
          <path d="M14 9 L6 16 M14 9 L22 16" />
          <rect x="4" y="16" width="20" height="8" />
          <line x1="10" y1="16" x2="10" y2="24" />
          <line x1="18" y1="16" x2="18" y2="24" />
        </svg>
      );
    case 'industrial-machinery':
      return (
        <svg {...props}>
          <rect x="4" y="10" width="20" height="12" />
          <circle cx="14" cy="16" r="3.5" />
          <line x1="8" y1="10" x2="8" y2="5" />
          <line x1="20" y1="10" x2="20" y2="5" />
          <line x1="5" y1="5" x2="23" y2="5" />
          <line x1="2" y1="25" x2="26" y2="25" />
        </svg>
      );
    case 'loading-unloading':
      return (
        <svg {...props}>
          <line x1="16" y1="2" x2="16" y2="11" />
          <rect x="10" y="11" width="12" height="7" />
          <line x1="2" y1="21" x2="26" y2="21" />
          <circle cx="7" cy="24" r="2" />
          <circle cx="21" cy="24" r="2" />
          <path d="M2 21 V15 H7" />
        </svg>
      );
    case 'structural-components':
      return (
        <svg {...props}>
          <line x1="4" y1="6" x2="24" y2="6" />
          <line x1="4" y1="11" x2="24" y2="11" />
          <line x1="14" y1="6" x2="14" y2="24" />
          <line x1="6" y1="24" x2="22" y2="24" />
          <line x1="8" y1="11" x2="14" y2="17" />
          <line x1="20" y1="11" x2="14" y2="17" />
        </svg>
      );
    case 'equipment-relocation':
      return (
        <svg {...props}>
          <rect x="4" y="13" width="10" height="9" />
          <rect x="16" y="13" width="8" height="9" strokeDasharray="2 2" />
          <path d="M9 10 C9 5, 20 5, 20 10" />
          <polyline points="17.5,8 20,10.5 22.5,8" />
        </svg>
      );
    case 'infrastructure-support':
      return (
        <svg {...props}>
          <line x1="2" y1="12" x2="26" y2="12" />
          <line x1="7" y1="12" x2="7" y2="24" />
          <line x1="21" y1="12" x2="21" y2="24" />
          <path d="M7 18 Q14 12 21 18" />
          <line x1="14" y1="3" x2="14" y2="12" />
          <line x1="10" y1="3" x2="18" y2="3" />
        </svg>
      );
    case 'factory-warehouse':
      return (
        <svg {...props}>
          <polygon points="3,11 14,4 25,11 25,24 3,24" />
          <line x1="14" y1="8" x2="14" y2="15" />
          <rect x="9" y="15" width="10" height="6" />
        </svg>
      );
    case 'machinery-installation':
      return (
        <svg {...props}>
          <line x1="14" y1="2" x2="14" y2="9" />
          <rect x="7" y="9" width="14" height="9" />
          <line x1="4" y1="23" x2="24" y2="23" />
          <line x1="9" y1="20" x2="9" y2="25" />
          <line x1="19" y1="20" x2="19" y2="25" />
        </svg>
      );
  }
};
