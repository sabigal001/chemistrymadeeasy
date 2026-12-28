import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Hash } from 'lucide-react';
import type { MoleculeAtom, MoleculeBond } from '../../types';

interface MoleculeCanvasProps {
  atoms: MoleculeAtom[];
  bonds: MoleculeBond[];
  highlightRoles?: ('parent' | 'functional' | 'substituent' | 'oxygen' | 'ring')[];
  showNumbers?: boolean;
  showAltNumbers?: boolean;
  isAromatic?: boolean;
  caption?: string;
}

export const MoleculeCanvas: React.FC<MoleculeCanvasProps> = ({
  atoms,
  bonds,
  highlightRoles = [],
  showNumbers = true,
  showAltNumbers: initialAlt = false,
  isAromatic = false,
  caption,
}) => {
  const [zoom, setZoom] = useState(1);
  const [showAlt, setShowAlt] = useState(initialAlt);
  const [selectedAtom, setSelectedAtom] = useState<MoleculeAtom | null>(null);

  const byId = Object.fromEntries(atoms.map((a) => [a.id, a]));
  const hasAltNumbers = atoms.some((a) => a.altChainNumber !== undefined);

  const roleIsActive = (role: MoleculeAtom['role']) => {
    if (highlightRoles.length === 0) return true;
    return highlightRoles.includes(role as never);
  };

  const renderBond = (b: MoleculeBond, idx: number) => {
    const a1 = byId[b.from];
    const a2 = byId[b.to];
    if (!a1 || !a2) return null;

    const active = highlightRoles.length === 0 || (b.role ? highlightRoles.includes(b.role) : true);
    const stroke =
      b.role === 'functional' && active
        ? '#7967FF'
        : b.role === 'substituent' && active
        ? '#53D8E8'
        : active
        ? 'rgba(247,247,250,0.65)'
        : 'rgba(247,247,250,0.16)';

    const dx = a2.x - a1.x;
    const dy = a2.y - a1.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * 4.5;
    const ny = (dx / len) * 4.5;

    if (b.order === 2) {
      return (
        <g key={idx}>
          <line x1={a1.x + nx} y1={a1.y + ny} x2={a2.x + nx} y2={a2.y + ny} stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
          <line x1={a1.x - nx} y1={a1.y - ny} x2={a2.x - nx} y2={a2.y - ny} stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );
    }

    if (b.order === 3) {
      return (
        <g key={idx}>
          <line x1={a1.x} y1={a1.y} x2={a2.x} y2={a2.y} stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
          <line x1={a1.x + nx * 1.4} y1={a1.y + ny * 1.4} x2={a2.x + nx * 1.4} y2={a2.y + ny * 1.4} stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
          <line x1={a1.x - nx * 1.4} y1={a1.y - ny * 1.4} x2={a2.x - nx * 1.4} y2={a2.y - ny * 1.4} stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    }

    return (
      <line
        key={idx}
        x1={a1.x}
        y1={a1.y}
        x2={a2.x}
        y2={a2.y}
        stroke={stroke}
        strokeWidth={active ? '3.2' : '2'}
        strokeLinecap="round"
      />
    );
  };

  return (
    <div className="rounded-2xl bg-midnight border border-white/10 overflow-hidden flex flex-col">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/10 bg-white/[0.02]">
        <div className="flex items-center gap-3 text-[11px] font-mono text-white/65">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo border border-violet-muted/60" />
            Parent
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-violet" />
            Principal
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
            Substituent
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {hasAltNumbers && showNumbers && (
            <button
              type="button"
              onClick={() => setShowAlt((prev) => !prev)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium inline-flex items-center gap-1 border transition-colors ${
                showAlt
                  ? 'bg-danger/20 text-danger border-danger/40'
                  : 'bg-white/5 text-white/75 border-white/10 hover:bg-white/10'
              }`}
              title="Toggle reverse numbering comparison"
            >
              <Hash className="w-3 h-3" />
              <span>{showAlt ? 'Reverse # (Wrong)' : 'Compare #'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
            aria-label="Zoom out molecule"
            className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/80"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
            aria-label="Zoom in molecule"
            className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/80"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setShowAlt(false);
              setSelectedAtom(null);
            }}
            aria-label="Reset molecule view"
            className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/80"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive SVG viewport */}
      <div className="relative bg-grid-dark min-h-[250px] sm:min-h-[300px] flex items-center justify-center overflow-auto p-3">
        <svg
          viewBox="0 0 560 300"
          className="w-full h-auto max-w-[600px] transition-transform duration-200 origin-center select-none"
          style={{ transform: `scale(${zoom})` }}
          role="img"
          aria-label={caption ?? 'Interactive chemical structure diagram'}
        >
          {/* Aromatic delocalized ring */}
          {isAromatic && (
            <circle
              cx="280"
              cy="150"
              r="52"
              fill="none"
              stroke="rgba(83,216,232,0.55)"
              strokeWidth="2.2"
              strokeDasharray="6 4"
            />
          )}

          {bonds.map((b, i) => renderBond(b, i))}

          {atoms.map((atom) => {
            const active = roleIsActive(atom.role);
            const isSelected = selectedAtom?.id === atom.id;
            const fill =
              atom.role === 'functional'
                ? '#4B3FB3'
                : atom.role === 'oxygen'
                ? '#562939'
                : atom.role === 'substituent'
                ? '#15313E'
                : atom.role === 'ring'
                ? '#222A48'
                : '#1F2640';
            const stroke =
              atom.role === 'functional'
                ? '#A69BFF'
                : atom.role === 'oxygen'
                ? '#EF6464'
                : atom.role === 'substituent'
                ? '#53D8E8'
                : active
                ? 'rgba(247,247,250,0.65)'
                : 'rgba(247,247,250,0.2)';

            const displayedNumber = showAlt && atom.altChainNumber !== undefined ? atom.altChainNumber : atom.chainNumber;

            return (
              <g
                key={atom.id}
                transform={`translate(${atom.x}, ${atom.y})`}
                opacity={active || isSelected ? 1 : 0.35}
                onClick={() => setSelectedAtom(atom)}
                className="cursor-pointer transition-opacity duration-200"
                role="button"
                tabIndex={0}
                aria-label={`${atom.label}: ${atom.tooltip}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedAtom(atom);
                }}
              >
                {isSelected && (
                  <circle r="30" fill="none" stroke="#53D8E8" strokeWidth="1.8" strokeDasharray="3 3" />
                )}
                <circle r="22" fill={fill} stroke={stroke} strokeWidth={isSelected ? 2.6 : 1.9} />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#F7F7FA"
                  className="font-mono font-semibold"
                  fontSize="11.5"
                >
                  {atom.label}
                </text>

                {showNumbers && displayedNumber !== undefined && (
                  <g transform="translate(18, -18)">
                    <circle
                      r="9.5"
                      fill={showAlt ? '#EF6464' : '#7967FF'}
                      stroke="#101521"
                      strokeWidth="1.5"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#FFFFFF"
                      className="font-mono font-bold"
                      fontSize="9.5"
                    >
                      {displayedNumber}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected atom tooltip bar */}
      <div className="px-4 py-3 border-t border-white/10 bg-white/[0.03] flex items-center justify-between gap-3 text-xs">
        {selectedAtom ? (
          <div className="flex items-center gap-2.5 text-white/90">
            <span className="font-mono font-bold px-2 py-0.5 rounded-md bg-violet/25 text-violet-muted">
              {selectedAtom.label}
            </span>
            <span>{selectedAtom.tooltip}</span>
          </div>
        ) : (
          <span className="text-white/55">Click any atom or group to inspect its role in the IUPAC name.</span>
        )}
        {caption && <span className="hidden sm:inline font-mono text-[11px] text-white/45 shrink-0">{caption}</span>}
      </div>
    </div>
  );
};
