import React, { useState } from 'react';

type BlueprintKey = 'prefix' | 'parent' | 'locant' | 'suffix';

const PARTS: Record<
  BlueprintKey,
  {
    chip: string;
    label: string;
    colorClass: string;
    strokeHex: string;
    fillHex: string;
    explanation: string;
    rule: string;
  }
> = {
  prefix: {
    chip: '2-methyl',
    label: 'Substituent & locant',
    colorClass: 'bg-cyan text-midnight border-cyan',
    strokeHex: '#53D8E8',
    fillHex: '#15313E',
    explanation:
      'A one-carbon branch (–CH₃) called “methyl” is attached to Carbon 2 of the main chain.',
    rule: 'Always state the branch position right before its name.',
  },
  parent: {
    chip: 'butan',
    label: 'Parent chain (4 carbons)',
    colorClass: 'bg-indigo text-white border-indigo',
    strokeHex: '#A69BFF',
    fillHex: '#252D50',
    explanation:
      'The longest continuous carbon chain containing the –OH carbon has 4 atoms → root “but-” + saturated infix “-an-”.',
    rule: 'Trace corners—never assume chains only run horizontally.',
  },
  locant: {
    chip: '-1-',
    label: 'Functional group position',
    colorClass: 'bg-success text-white border-success',
    strokeHex: '#38B982',
    fillHex: '#163D30',
    explanation:
      'Numbering begins from the right so the principal –OH carbon receives position 1 instead of position 4.',
    rule: 'Principal functional groups beat alkyl branches when numbering.',
  },
  suffix: {
    chip: 'ol',
    label: 'Principal functional suffix',
    colorClass: 'bg-violet text-white border-violet',
    strokeHex: '#7967FF',
    fillHex: '#362D73',
    explanation:
      'The hydroxyl (–OH) group identifies this compound as an alcohol, replacing the final “-e” of butane with “-ol”.',
    rule: 'A molecule may only carry ONE principal suffix.',
  },
};

export const BlueprintMolecule: React.FC = () => {
  const [active, setActive] = useState<BlueprintKey>('prefix');
  const current = PARTS[active];

  const isHighlighted = (part: BlueprintKey) => active === part;

  return (
    <div className="rounded-3xl bg-white dark:bg-midnight-card border border-indigo/10 dark:border-white/10 shadow-card p-6 sm:p-8 space-y-6">
      {/* Clickable name formula */}
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="text-[11px] font-mono uppercase tracking-widest text-slatec">
          Click any piece of the name
        </span>
        <div className="inline-flex flex-wrap items-center justify-center gap-1 p-2 rounded-2xl bg-surface dark:bg-midnight border border-indigo/10 dark:border-white/10">
          {(['prefix', 'parent', 'locant', 'suffix'] as BlueprintKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={`px-3.5 py-2 rounded-xl font-mono text-base sm:text-xl font-bold border transition-all ${
                active === key
                  ? `${PARTS[key].colorClass} shadow-sm scale-[1.03]`
                  : 'bg-white dark:bg-midnight-card border-indigo/10 dark:border-white/10 text-midnight dark:text-surface hover:border-violet/50'
              }`}
            >
              {PARTS[key].chip}
            </button>
          ))}
        </div>
      </div>

      {/* Synchronized SVG */}
      <div className="rounded-2xl bg-midnight border border-white/10 p-4 sm:p-6">
        <svg viewBox="0 0 560 270" className="w-full h-auto" role="img" aria-label="Annotated blueprint of 2-methylbutan-1-ol">
          {/* Parent backbone bonds */}
          <line x1="85" y1="130" x2="185" y2="78" stroke={isHighlighted('parent') ? '#A69BFF' : 'rgba(255,255,255,0.28)'} strokeWidth={isHighlighted('parent') ? 4.5 : 3} strokeLinecap="round" />
          <line x1="185" y1="78" x2="285" y2="130" stroke={isHighlighted('parent') ? '#A69BFF' : 'rgba(255,255,255,0.28)'} strokeWidth={isHighlighted('parent') ? 4.5 : 3} strokeLinecap="round" />
          <line x1="285" y1="130" x2="385" y2="78" stroke={isHighlighted('parent') ? '#A69BFF' : 'rgba(255,255,255,0.28)'} strokeWidth={isHighlighted('parent') ? 4.5 : 3} strokeLinecap="round" />
          {/* Methyl bond */}
          <line x1="285" y1="130" x2="285" y2="215" stroke={isHighlighted('prefix') ? '#53D8E8' : 'rgba(255,255,255,0.25)'} strokeWidth={isHighlighted('prefix') ? 4.5 : 3} strokeLinecap="round" />
          {/* OH bond */}
          <line x1="385" y1="78" x2="480" y2="130" stroke={isHighlighted('suffix') ? '#7967FF' : 'rgba(255,255,255,0.25)'} strokeWidth={isHighlighted('suffix') ? 4.5 : 3} strokeLinecap="round" />

          {/* Parent nodes */}
          {[
            { x: 85, y: 130, label: 'CH₃', num: '4' },
            { x: 185, y: 78, label: 'CH₂', num: '3' },
            { x: 285, y: 130, label: 'CH', num: '2' },
            { x: 385, y: 78, label: 'CH₂', num: '1' },
          ].map((node) => {
            const hl =
              isHighlighted('parent') || (node.num === '1' && isHighlighted('locant'));
            const stroke =
              node.num === '1' && isHighlighted('locant')
                ? '#38B982'
                : isHighlighted('parent')
                ? '#A69BFF'
                : 'rgba(255,255,255,0.3)';
            const fill =
              node.num === '1' && isHighlighted('locant')
                ? '#163D30'
                : isHighlighted('parent')
                ? '#252D50'
                : '#171E31';
            return (
              <g key={node.num} transform={`translate(${node.x},${node.y})`}>
                {hl && (
                  <circle r="31" fill="none" stroke={stroke} strokeWidth="1.5" opacity="0.6" strokeDasharray="4 3" />
                )}
                <circle r="24" fill={fill} stroke={stroke} strokeWidth={hl ? 2.5 : 1.75} />
                <text textAnchor="middle" dominantBaseline="central" fill="#F7F7FA" className="font-mono font-semibold" fontSize="12">
                  {node.label}
                </text>
                <circle cx="19" cy="-19" r="10" fill={node.num === '1' && isHighlighted('locant') ? '#38B982' : '#101521'} stroke={stroke} strokeWidth="1.5" />
                <text x="19" y="-19" textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" className="font-mono font-bold" fontSize="10">
                  {node.num}
                </text>
              </g>
            );
          })}

          {/* Methyl substituent */}
          <g transform="translate(285,215)" className="cursor-pointer" onClick={() => setActive('prefix')}>
            {isHighlighted('prefix') && (
              <circle r="31" fill="none" stroke="#53D8E8" strokeWidth="1.5" opacity="0.7" strokeDasharray="4 3" />
            )}
            <circle
              r="24"
              fill={isHighlighted('prefix') ? '#15313E' : '#171E31'}
              stroke={isHighlighted('prefix') ? '#53D8E8' : 'rgba(83,216,232,0.4)'}
              strokeWidth={isHighlighted('prefix') ? 2.5 : 1.75}
            />
            <text textAnchor="middle" dominantBaseline="central" fill="#F7F7FA" className="font-mono font-semibold" fontSize="12">
              CH₃
            </text>
          </g>

          {/* OH functional group */}
          <g transform="translate(480,130)" className="cursor-pointer" onClick={() => setActive('suffix')}>
            {isHighlighted('suffix') && (
              <circle r="33" fill="none" stroke="#7967FF" strokeWidth="1.5" opacity="0.8" strokeDasharray="4 3" />
            )}
            <circle
              r="26"
              fill={isHighlighted('suffix') ? '#362D73' : '#1E1A3E'}
              stroke={isHighlighted('suffix') ? '#7967FF' : 'rgba(121,103,255,0.45)'}
              strokeWidth={isHighlighted('suffix') ? 2.5 : 1.75}
            />
            <text textAnchor="middle" dominantBaseline="central" fill="#F7F7FA" className="font-mono font-semibold" fontSize="13">
              OH
            </text>
          </g>
        </svg>
      </div>

      {/* Synchronized explanation */}
      <div className="rounded-2xl bg-surface dark:bg-midnight p-5 border border-indigo/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-violet/15 text-violet">
              {current.chip}
            </span>
            <span className="font-display font-bold text-sm text-midnight dark:text-surface">
              {current.label}
            </span>
          </div>
          <p className="text-sm text-slatec-dark dark:text-slatec-light leading-relaxed max-w-2xl">
            {current.explanation}
          </p>
        </div>
        <div className="shrink-0 sm:max-w-[210px] text-xs text-slatec border-t sm:border-t-0 sm:border-l border-indigo/10 dark:border-white/10 pt-3 sm:pt-0 sm:pl-4">
          <span className="font-semibold text-indigo dark:text-cyan block mb-0.5">Key rule</span>
          {current.rule}
        </div>
      </div>

      <p className="text-xs text-slatec text-center">
        Note: This 4-part blueprint is an introductory starting point—polyfunctional, cyclic, aromatic, and stereochemical molecules add seniority and descriptor rules taught inside the curriculum.
      </p>
    </div>
  );
};
