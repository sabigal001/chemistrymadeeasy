import React, { useState } from 'react';

interface HeroAtom {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  role: 'parent' | 'substituent' | 'functional' | 'hydrogen';
  title: string;
  detail: string;
}

const HERO_ATOMS: HeroAtom[] = [
  { id: 'c4', label: 'CH₃', x: 78, y: 185, role: 'parent', title: 'C-4 (Parent Chain)', detail: 'Terminal carbon of the 4-carbon backbone (butan-).' },
  { id: 'c3', label: 'CH₂', x: 158, y: 122, role: 'parent', title: 'C-3 (Parent Chain)', detail: 'Internal methylene carbon linking C-4 and C-2.' },
  { id: 'c2', label: 'CH', x: 244, y: 185, role: 'parent', title: 'C-2 (Branch Point)', detail: 'Carries the methyl substituent giving “2-methyl”.' },
  { id: 'me', label: 'CH₃', x: 244, y: 274, role: 'substituent', title: 'Methyl Substituent', detail: 'One-carbon branch attached at C-2 → prefix “2-methyl”.' },
  { id: 'c1', label: 'CH₂', x: 330, y: 122, role: 'parent', title: 'C-1 (Principal Carbon)', detail: 'Numbered 1 because it attaches directly to –OH.' },
  { id: 'oh', label: 'OH', x: 406, y: 175, role: 'functional', title: 'Hydroxyl Group (–OH)', detail: 'Principal functional group → suffix “-1-ol”.' },
  { id: 'h1', label: 'H', x: 158, y: 66, role: 'hydrogen', title: 'Hydrogen atom', detail: 'Implicitly completes carbon’s tetravalent bond shell.' },
  { id: 'h2', label: 'H', x: 330, y: 66, role: 'hydrogen', title: 'Hydrogen atom', detail: 'C-1 also bonds to two hydrogens to reach 4 bonds.' },
];

const HERO_BONDS = [
  { from: 'c4', to: 'c3', color: 'stroke-white/40', width: 3 },
  { from: 'c3', to: 'c2', color: 'stroke-white/40', width: 3 },
  { from: 'c2', to: 'me', color: 'stroke-cyan/80', width: 3 },
  { from: 'c2', to: 'c1', color: 'stroke-white/40', width: 3 },
  { from: 'c1', to: 'oh', color: 'stroke-violet', width: 3.5 },
  { from: 'c3', to: 'h1', color: 'stroke-white/15', width: 1.5, dashed: true },
  { from: 'c1', to: 'h2', color: 'stroke-white/15', width: 1.5, dashed: true },
];

export const HeroMolecule: React.FC = () => {
  const [hovered, setHovered] = useState<HeroAtom | null>(HERO_ATOMS[5]);

  const byId = Object.fromEntries(HERO_ATOMS.map((a) => [a.id, a]));

  return (
    <div className="relative rounded-3xl bg-midnight border border-white/10 p-5 sm:p-6 shadow-2xl overflow-hidden">
      {/* Subtle scientific grid backdrop */}
      <div className="absolute inset-0 bg-grid-dark opacity-70 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-violet/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-56 h-56 rounded-full bg-cyan/15 blur-3xl pointer-events-none" />

      {/* Top scientific HUD bar */}
      <div className="relative flex items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-success" />
          <span className="font-mono text-[11px] text-white/75 tracking-wide">
            INTERACTIVE • C₅H₁₂O
          </span>
        </div>
        <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-violet/20 text-violet-muted border border-violet/30">
          2-methylbutan-1-ol
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="relative mt-2">
        <svg viewBox="0 0 470 325" className="w-full h-auto select-none" role="img" aria-label="Interactive molecular structure of 2-methylbutan-1-ol">
          {/* Orbital rings */}
          <ellipse
            cx="244"
            cy="160"
            rx="185"
            ry="118"
            fill="none"
            stroke="rgba(121,103,255,0.16)"
            strokeWidth="1"
            strokeDasharray="5 6"
            className="animate-pulse-ring origin-center"
          />
          <circle
            cx="406"
            cy="175"
            r="44"
            fill="none"
            stroke="rgba(121,103,255,0.32)"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />
          <circle
            cx="244"
            cy="274"
            r="34"
            fill="none"
            stroke="rgba(83,216,232,0.32)"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />

          {/* Bonds */}
          {HERO_BONDS.map((b) => {
            const a1 = byId[b.from];
            const a2 = byId[b.to];
            return (
              <line
                key={`${b.from}-${b.to}`}
                x1={a1.x}
                y1={a1.y}
                x2={a2.x}
                y2={a2.y}
                className={b.color}
                strokeWidth={b.width}
                strokeLinecap="round"
                strokeDasharray={b.dashed ? '4 4' : undefined}
              />
            );
          })}

          {/* Atoms */}
          {HERO_ATOMS.map((atom) => {
            const isSelected = hovered?.id === atom.id;
            const r = atom.role === 'hydrogen' ? 14 : atom.role === 'functional' ? 26 : 23;
            const fill =
              atom.role === 'functional'
                ? '#7967FF'
                : atom.role === 'substituent'
                ? '#15313E'
                : atom.role === 'hydrogen'
                ? '#1A2136'
                : '#1E2640';
            const stroke =
              atom.role === 'functional'
                ? '#B9AEFF'
                : atom.role === 'substituent'
                ? '#53D8E8'
                : atom.role === 'hydrogen'
                ? 'rgba(255,255,255,0.22)'
                : isSelected
                ? '#7967FF'
                : 'rgba(255,255,255,0.35)';

            return (
              <g
                key={atom.id}
                transform={`translate(${atom.x}, ${atom.y})`}
                onMouseEnter={() => setHovered(atom)}
                onClick={() => setHovered(atom)}
                className="cursor-pointer transition-transform duration-200"
                role="button"
                tabIndex={0}
                aria-label={`${atom.label}: ${atom.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setHovered(atom);
                }}
              >
                {isSelected && (
                  <circle
                    r={r + 8}
                    fill="none"
                    stroke={atom.role === 'substituent' ? '#53D8E8' : '#7967FF'}
                    strokeWidth="1.5"
                    opacity="0.7"
                  />
                )}
                <circle r={r} fill={fill} stroke={stroke} strokeWidth={isSelected ? 2.5 : 1.75} />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={atom.role === 'hydrogen' ? 'rgba(255,255,255,0.6)' : '#F7F7FA'}
                  className="font-mono font-semibold"
                  fontSize={atom.role === 'hydrogen' ? '10' : '11.5'}
                >
                  {atom.label}
                </text>
              </g>
            );
          })}

          {/* Functional labels */}
          <text x="378" y="232" className="fill-violet-muted font-mono text-[10px]">
            principal group (-ol)
          </text>
          <text x="122" y="278" className="fill-cyan font-mono text-[10px]">
            branch (-methyl)
          </text>
        </svg>
      </div>

      {/* Interactive inspector card */}
      <div className="relative mt-2 rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 flex items-start justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-[11px] font-mono uppercase tracking-wider text-cyan">
            {hovered ? hovered.title : 'Hover or tap any atom'}
          </p>
          <p className="text-xs text-white/80 leading-relaxed">
            {hovered ? hovered.detail : 'Explore how every atom contributes to the IUPAC name.'}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[10px] px-2 py-1 rounded-md bg-white/10 text-white/70">
          Tap atoms
        </span>
      </div>
    </div>
  );
};
