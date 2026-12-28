import React from 'react';
import type { IsomerCompoundInfo } from '../../types';

interface IsomerDiagramProps {
  diagramKey: IsomerCompoundInfo['diagramKey'];
  highlightDiff?: boolean;
}

const Node: React.FC<{
  x: number;
  y: number;
  label: string;
  accent?: 'parent' | 'sub' | 'func' | 'h';
}> = ({ x, y, label, accent = 'parent' }) => {
  const fill =
    accent === 'func'
      ? '#4B3FB3'
      : accent === 'sub'
      ? '#15313E'
      : accent === 'h'
      ? '#181F30'
      : '#232B47';
  const stroke =
    accent === 'func'
      ? '#A69BFF'
      : accent === 'sub'
      ? '#53D8E8'
      : accent === 'h'
      ? 'rgba(255,255,255,0.28)'
      : 'rgba(255,255,255,0.45)';
  const r = accent === 'h' ? 15 : 21;
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r} fill={fill} stroke={stroke} strokeWidth="2" />
      <text
        textAnchor="middle"
        dominantBaseline="central"
        fill="#F7F7FA"
        className="font-mono font-semibold"
        fontSize={accent === 'h' ? '11' : '11.5'}
      >
        {label}
      </text>
    </g>
  );
};

export const IsomerDiagram: React.FC<IsomerDiagramProps> = ({ diagramKey, highlightDiff = true }) => {
  const hl = highlightDiff ? 'sub' : 'parent';
  const fhl = highlightDiff ? 'func' : 'parent';

  return (
    <div className="rounded-xl bg-midnight border border-white/10 p-3 flex items-center justify-center">
      <svg viewBox="0 0 340 190" className="w-full h-auto max-w-[340px]" role="img" aria-label={`Structural diagram for ${diagramKey}`}>
        {diagramKey === 'butane' && (
          <>
            <line x1="45" y1="110" x2="120" y2="70" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
            <line x1="120" y1="70" x2="200" y2="110" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
            <line x1="200" y1="110" x2="280" y2="70" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
            <Node x={45} y={110} label="CH₃" />
            <Node x={120} y={70} label="CH₂" />
            <Node x={200} y={110} label="CH₂" />
            <Node x={280} y={70} label="CH₃" />
            <text x="170" y="165" textAnchor="middle" fill="#8991A5" className="font-mono text-[10px]">
              4-carbon continuous linear chain
            </text>
          </>
        )}

        {diagramKey === 'isobutane' && (
          <>
            <line x1="65" y1="78" x2="170" y2="78" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
            <line x1="170" y1="78" x2="275" y2="78" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
            <line x1="170" y1="78" x2="170" y2="145" stroke={highlightDiff ? '#53D8E8' : 'rgba(255,255,255,0.5)'} strokeWidth="3.5" />
            <Node x={65} y={78} label="CH₃" />
            <Node x={170} y={78} label="CH" />
            <Node x={275} y={78} label="CH₃" />
            <Node x={170} y={145} label="CH₃" accent={hl} />
          </>
        )}

        {diagramKey === 'propan-1-ol' && (
          <>
            <line x1="50" y1="100" x2="130" y2="72" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
            <line x1="130" y1="72" x2="210" y2="100" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
            <line x1="210" y1="100" x2="290" y2="72" stroke={highlightDiff ? '#7967FF' : 'rgba(255,255,255,0.5)'} strokeWidth="3.5" />
            <Node x={50} y={100} label="CH₃" />
            <Node x={130} y={72} label="CH₂" />
            <Node x={210} y={100} label="CH₂" />
            <Node x={290} y={72} label="OH" accent={fhl} />
            <text x="210" y="140" textAnchor="middle" fill="#A69BFF" className="font-mono text-[10px]">
              –OH at C-1 (1°)
            </text>
          </>
        )}

        {diagramKey === 'propan-2-ol' && (
          <>
            <line x1="65" y1="76" x2="170" y2="76" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
            <line x1="170" y1="76" x2="275" y2="76" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
            <line x1="170" y1="76" x2="170" y2="145" stroke={highlightDiff ? '#7967FF' : 'rgba(255,255,255,0.5)'} strokeWidth="3.5" />
            <Node x={65} y={76} label="CH₃" />
            <Node x={170} y={76} label="CH" />
            <Node x={275} y={76} label="CH₃" />
            <Node x={170} y={145} label="OH" accent={fhl} />
            <text x="258" y="145" textAnchor="middle" fill="#A69BFF" className="font-mono text-[10px]">
              –OH at C-2 (2°)
            </text>
          </>
        )}

        {diagramKey === 'ethanol' && (
          <>
            <line x1="75" y1="100" x2="170" y2="100" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
            <line x1="170" y1="100" x2="265" y2="100" stroke={highlightDiff ? '#7967FF' : 'rgba(255,255,255,0.5)'} strokeWidth="3.5" />
            <Node x={75} y={100} label="CH₃" />
            <Node x={170} y={100} label="CH₂" />
            <Node x={265} y={100} label="OH" accent={fhl} />
            <text x="170" y="155" textAnchor="middle" fill="#A69BFF" className="font-mono text-[10px]">
              Hydrogen bonding (O–H)
            </text>
          </>
        )}

        {diagramKey === 'methoxymethane' && (
          <>
            <line x1="75" y1="100" x2="170" y2="100" stroke={highlightDiff ? '#53D8E8' : 'rgba(255,255,255,0.5)'} strokeWidth="3.5" />
            <line x1="170" y1="100" x2="265" y2="100" stroke={highlightDiff ? '#53D8E8' : 'rgba(255,255,255,0.5)'} strokeWidth="3.5" />
            <Node x={75} y={100} label="CH₃" />
            <Node x={170} y={100} label="O" accent={hl} />
            <Node x={265} y={100} label="CH₃" />
            <text x="170" y="155" textAnchor="middle" fill="#53D8E8" className="font-mono text-[10px]">
              Ether bridge (C–O–C)
            </text>
          </>
        )}

        {diagramKey === 'cis-but-2-ene' && (
          <>
            {/* Double bond */}
            <line x1="125" y1="91" x2="215" y2="91" stroke="#A69BFF" strokeWidth="3" />
            <line x1="125" y1="99" x2="215" y2="99" stroke="#A69BFF" strokeWidth="3" />
            {/* Same-side methyls on top */}
            <line x1="125" y1="95" x2="72" y2="46" stroke="#53D8E8" strokeWidth="3" />
            <line x1="215" y1="95" x2="268" y2="46" stroke="#53D8E8" strokeWidth="3" />
            {/* Hydrogens on bottom */}
            <line x1="125" y1="95" x2="72" y2="145" stroke="rgba(255,255,255,0.35)" strokeWidth="2.2" />
            <line x1="215" y1="95" x2="268" y2="145" stroke="rgba(255,255,255,0.35)" strokeWidth="2.2" />
            <Node x={125} y={95} label="C" accent="func" />
            <Node x={215} y={95} label="C" accent="func" />
            <Node x={72} y={46} label="CH₃" accent={hl} />
            <Node x={268} y={46} label="CH₃" accent={hl} />
            <Node x={72} y={145} label="H" accent="h" />
            <Node x={268} y={145} label="H" accent="h" />
            <text x="170" y="30" textAnchor="middle" fill="#53D8E8" className="font-mono text-[10px]">
              Same side → cis (Z)
            </text>
          </>
        )}

        {diagramKey === 'trans-but-2-ene' && (
          <>
            <line x1="125" y1="91" x2="215" y2="91" stroke="#A69BFF" strokeWidth="3" />
            <line x1="125" y1="99" x2="215" y2="99" stroke="#A69BFF" strokeWidth="3" />
            {/* Opposite diagonal methyls */}
            <line x1="125" y1="95" x2="72" y2="46" stroke="#53D8E8" strokeWidth="3" />
            <line x1="215" y1="95" x2="268" y2="145" stroke="#53D8E8" strokeWidth="3" />
            <line x1="125" y1="95" x2="72" y2="145" stroke="rgba(255,255,255,0.35)" strokeWidth="2.2" />
            <line x1="215" y1="95" x2="268" y2="46" stroke="rgba(255,255,255,0.35)" strokeWidth="2.2" />
            <Node x={125} y={95} label="C" accent="func" />
            <Node x={215} y={95} label="C" accent="func" />
            <Node x={72} y={46} label="CH₃" accent={hl} />
            <Node x={268} y={145} label="CH₃" accent={hl} />
            <Node x={72} y={145} label="H" accent="h" />
            <Node x={268} y={46} label="H" accent="h" />
            <text x="170" y="170" textAnchor="middle" fill="#53D8E8" className="font-mono text-[10px]">
              Opposite sides → trans (E)
            </text>
          </>
        )}

        {(diagramKey === 's-2-chlorobutane' || diagramKey === 'r-2-chlorobutane') && (
          <>
            {/* Chiral tetrahedral centre */}
            {diagramKey === 's-2-chlorobutane' ? (
              <>
                <line x1="170" y1="96" x2="170" y2="38" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
                <line x1="170" y1="96" x2="90" y2="138" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
                {/* Solid wedge toward viewer (Cl) */}
                <polygon points="170,96 240,148 252,132" fill="#53D8E8" opacity="0.85" />
                {/* Dashed wedge away (H) */}
                <line x1="170" y1="96" x2="236" y2="62" stroke="rgba(255,255,255,0.45)" strokeWidth="2.4" strokeDasharray="4 4" />
                <Node x={170} y={96} label="C*" accent="func" />
                <Node x={170} y={38} label="CH₃" />
                <Node x={90} y={138} label="C₂H₅" />
                <Node x={252} y={145} label="Cl" accent={hl} />
                <Node x={245} y={56} label="H" accent="h" />
                <text x="170" y="175" textAnchor="middle" fill="#A69BFF" className="font-mono text-[10px]">
                  (S) • solid wedge = forward, dashed = back
                </text>
              </>
            ) : (
              <>
                <line x1="170" y1="96" x2="170" y2="38" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
                <line x1="170" y1="96" x2="250" y2="138" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
                <polygon points="170,96 100,148 88,132" fill="#53D8E8" opacity="0.85" />
                <line x1="170" y1="96" x2="104" y2="62" stroke="rgba(255,255,255,0.45)" strokeWidth="2.4" strokeDasharray="4 4" />
                <Node x={170} y={96} label="C*" accent="func" />
                <Node x={170} y={38} label="CH₃" />
                <Node x={250} y={138} label="C₂H₅" />
                <Node x={88} y={145} label="Cl" accent={hl} />
                <Node x={95} y={56} label="H" accent="h" />
                <text x="170" y="175" textAnchor="middle" fill="#A69BFF" className="font-mono text-[10px]">
                  (R) • non-superimposable mirror image
                </text>
              </>
            )}
          </>
        )}
      </svg>
    </div>
  );
};
