import type {
  FunctionalGroupType,
  IupacCompoundInput,
  IupacEngineResult,
  NamingStepDetail,
} from '../../../types';

const CARBON_ROOTS: Record<number, string> = {
  1: 'meth',
  2: 'eth',
  3: 'prop',
  4: 'but',
  5: 'pent',
  6: 'hex',
  7: 'hept',
  8: 'oct',
  9: 'non',
  10: 'dec',
};

const MULTIPLIERS: Record<number, string> = {
  1: '',
  2: 'di',
  3: 'tri',
  4: 'tetra',
  5: 'penta',
  6: 'hexa',
};

export interface GroupRuleMeta {
  label: string;
  priorityRank: number; // Lower = higher seniority
  suffix: string;
  prefixWhenSubordinate?: string;
  alwaysC1?: boolean;
  ruleCitation: string;
  example: string;
}

export const FUNCTIONAL_GROUP_PRIORITY: Record<FunctionalGroupType, GroupRuleMeta> = {
  carboxylic_acid: {
    label: 'Carboxylic acid (–COOH)',
    priorityRank: 1,
    suffix: 'oic acid',
    alwaysC1: true,
    ruleCitation: 'IUPAC P-44.1: Carboxylic acids hold the highest seniority in secondary-school organic nomenclature.',
    example: 'CH₃–COOH → ethanoic acid',
  },
  ester: {
    label: 'Ester (–COOR)',
    priorityRank: 2,
    suffix: 'oate',
    alwaysC1: true,
    ruleCitation: 'IUPAC P-65.6: Esters are named as two words: [alkyl on single-bonded O] [acyl chain + -oate].',
    example: 'CH₃–COO–CH₂CH₃ → ethyl ethanoate',
  },
  amide: {
    label: 'Amide (–CONH₂)',
    priorityRank: 3,
    suffix: 'amide',
    alwaysC1: true,
    ruleCitation: 'IUPAC P-66.1: Primary amides end in “-amide” with the carbonyl carbon numbered C-1.',
    example: 'CH₃–CONH₂ → ethanamide',
  },
  aldehyde: {
    label: 'Aldehyde (–CHO)',
    priorityRank: 4,
    suffix: 'al',
    prefixWhenSubordinate: 'oxo',
    alwaysC1: true,
    ruleCitation: 'IUPAC P-66.6: Terminal aldehydes take suffix “-al”; their carbon is implicitly C-1.',
    example: 'CH₃–CH₂–CHO → propanal',
  },
  ketone: {
    label: 'Ketone (C=O internal)',
    priorityRank: 5,
    suffix: 'one',
    prefixWhenSubordinate: 'oxo',
    ruleCitation: 'IUPAC P-64.2: Internal carbonyls take suffix “-one” with the lowest possible locant.',
    example: 'CH₃–CO–CH₂–CH₂–CH₃ → pentan-2-one',
  },
  alcohol: {
    label: 'Alcohol (–OH)',
    priorityRank: 6,
    suffix: 'ol',
    prefixWhenSubordinate: 'hydroxy',
    ruleCitation: 'IUPAC P-63.1: Hydroxyl as principal group takes suffix “-ol” and outranks multiple bonds and alkyl groups.',
    example: 'CH₃–CH(OH)–CH₃ → propan-2-ol',
  },
  amine: {
    label: 'Amine (–NH₂)',
    priorityRank: 7,
    suffix: 'amine',
    prefixWhenSubordinate: 'amino',
    ruleCitation: 'IUPAC P-62.2: Primary amines take suffix “-amine” with locant when needed.',
    example: 'CH₃–CH(NH₂)–CH₂–CH₃ → butan-2-amine',
  },
  alkene: {
    label: 'Alkene (C=C)',
    priorityRank: 8,
    suffix: 'ene',
    ruleCitation: 'IUPAC P-31.1: Carbon–carbon double bonds change the ending to “-ene” and take numbering priority over alkyl/halo groups.',
    example: 'CH₃–CH=CH–CH₃ → but-2-ene',
  },
  alkyne: {
    label: 'Alkyne (C≡C)',
    priorityRank: 9,
    suffix: 'yne',
    ruleCitation: 'IUPAC P-31.1: Carbon–carbon triple bonds change the ending to “-yne” and receive the lowest possible locant.',
    example: 'CH≡C–CH₂–CH₃ → but-1-yne',
  },
  haloalkane: {
    label: 'Haloalkane (–F, –Cl, –Br, –I)',
    priorityRank: 10,
    suffix: 'ane',
    ruleCitation: 'IUPAC P-61.3: Halogens never become suffixes; they are always written as alphabetical prefixes.',
    example: 'CH₃–CH(Br)–CH₃ → 2-bromopropane',
  },
  aromatic: {
    label: 'Aromatic benzene ring (C₆H₆)',
    priorityRank: 10,
    suffix: 'benzene',
    ruleCitation: 'IUPAC P-22.1: Substituted benzene rings are numbered for lowest locant set; substituents are alphabetized.',
    example: 'C₆H₄(Cl)(CH₃) → 1-chloro-4-methylbenzene',
  },
  cyclic_alkane: {
    label: 'Cyclic alkane ring',
    priorityRank: 10,
    suffix: 'ane',
    ruleCitation: 'IUPAC P-22.1: Saturated rings add the prefix “cyclo-” before the root length name.',
    example: 'C₆H₁₁–CH₃ → methylcyclohexane',
  },
  alkane: {
    label: 'Alkane (single C–C bonds only)',
    priorityRank: 11,
    suffix: 'ane',
    ruleCitation: 'IUPAC P-21.2: Saturated acyclic hydrocarbons take the ending “-ane”.',
    example: 'CH₃–CH₂–CH₂–CH₃ → butane',
  },
};

/**
 * Formats substituent groups into IUPAC prefix strings, sorted alphabetically
 * by base substituent name (ignoring multiplicative prefixes di-, tri-, tetra-).
 */
export function buildAlphabetizedPrefixes(
  substituents: { name: string; position: number }[],
  omitSingleLocant?: boolean
): { parts: string[]; grouped: { baseName: string; locants: number[]; prefixStr: string }[] } {
  const byName = new Map<string, number[]>();
  for (const sub of substituents) {
    const key = sub.name.trim().toLowerCase();
    const list = byName.get(key) ?? [];
    list.push(sub.position);
    byName.set(key, list);
  }

  const grouped = Array.from(byName.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([baseName, rawLocants]) => {
      const locants = [...rawLocants].sort((a, b) => a - b);
      const count = locants.length;
      const mult = MULTIPLIERS[count] ?? '';
      if (omitSingleLocant && count === 1) {
        return { baseName, locants, prefixStr: baseName };
      }
      const locantStr = locants.join(',');
      return {
        baseName,
        locants,
        prefixStr: `${locantStr}-${mult}${baseName}`,
      };
    });

  return {
    parts: grouped.map((g) => g.prefixStr),
    grouped,
  };
}

/**
 * Deterministic IUPAC Naming Engine for supported organic nomenclature cases.
 * Explicitly flags unsupported structures as out of scope rather than guessing.
 */
export function solveIupacName(input: IupacCompoundInput): IupacEngineResult {
  if (input.supportedScope === 'out_of_scope') {
    return {
      supported: false,
      outOfScopeReason:
        input.outOfScopeReason ??
        'This compound requires advanced bridged, fused, or spiro IUPAC rules outside the supported demo scope.',
      finalName: 'Out of demo scope',
      parentRoot: '—',
      infix: '—',
      suffix: '—',
      prefixes: [],
      principalPriorityRank: 99,
      locantSummary: 'Not computed for unsupported structure',
      steps: [],
    };
  }

  const groupMeta = FUNCTIONAL_GROUP_PRIORITY[input.principalGroup];
  const root = input.isAromatic ? 'benzene' : CARBON_ROOTS[input.parentCarbons];

  if (!root) {
    return {
      supported: false,
      outOfScopeReason: `Parent chain length ${input.parentCarbons} exceeds the supported demo range (C1–C10).`,
      finalName: 'Out of demo scope',
      parentRoot: '—',
      infix: '—',
      suffix: '—',
      prefixes: [],
      principalPriorityRank: 99,
      locantSummary: 'Exceeds C1–C10 range',
      steps: [],
    };
  }

  // Aromatic monosubstituted with 1 substituent omits "1-"
  const omitSingleLocant =
    (input.isAromatic || input.isCyclic) && input.substituents.length === 1;

  const { parts: prefixParts, grouped } = buildAlphabetizedPrefixes(
    input.substituents,
    omitSingleLocant
  );

  // Join prefix parts carefully: hyphens between number and letter
  const joinedPrefixes = prefixParts.join('-');

  const isCyclicPrefix = input.isCyclic && !input.isAromatic ? 'cyclo' : '';
  const hasMultipleBonds = input.multipleBondPositions && input.multipleBondPositions.length > 0;

  // Build infix & suffix
  let infix = 'an';
  let suffix = '';
  let coreName = '';

  const groupPos = [...(input.principalGroupPositions ?? [])].sort((a, b) => a - b);
  const groupMult = groupPos.length > 1 ? MULTIPLIERS[groupPos.length] ?? '' : '';

  if (input.isAromatic) {
    infix = '';
    suffix = 'benzene';
    coreName = `${joinedPrefixes}benzene`;
  } else if (input.isEster) {
    const alkyl = (input.esterAlkyl ?? '').trim().toLowerCase();
    infix = 'an';
    suffix = 'oate';
    const acylName = `${joinedPrefixes}${isCyclicPrefix}${root}anoate`;
    coreName = `${alkyl} ${acylName}`.trim();
  } else if (input.principalGroup === 'alkane' || input.principalGroup === 'haloalkane' || input.principalGroup === 'cyclic_alkane') {
    infix = 'an';
    suffix = 'e';
    coreName = `${joinedPrefixes}${isCyclicPrefix}${root}ane`;
  } else if (input.principalGroup === 'alkene') {
    const enePos = (input.multipleBondPositions ?? [])
      .filter((b) => b.type === 'ene')
      .map((b) => b.position)
      .sort((a, b) => a - b);
    const mult = enePos.length > 1 ? MULTIPLIERS[enePos.length] ?? '' : '';
    const needsLocant = input.parentCarbons >= 4 || enePos.length > 1;
    infix = enePos.length > 1 ? 'a' : '';
    suffix = needsLocant && enePos.length > 0 ? `-${enePos.join(',')}-${mult}ene` : `${mult}ene`;
    coreName = `${joinedPrefixes}${isCyclicPrefix}${root}${infix}${suffix}`;
  } else if (input.principalGroup === 'alkyne') {
    const ynePos = (input.multipleBondPositions ?? [])
      .filter((b) => b.type === 'yne')
      .map((b) => b.position)
      .sort((a, b) => a - b);
    const mult = ynePos.length > 1 ? MULTIPLIERS[ynePos.length] ?? '' : '';
    const needsLocant = input.parentCarbons >= 4 || ynePos.length > 1;
    infix = ynePos.length > 1 ? 'a' : '';
    suffix = needsLocant && ynePos.length > 0 ? `-${ynePos.join(',')}-${mult}yne` : `${mult}yne`;
    coreName = `${joinedPrefixes}${isCyclicPrefix}${root}${infix}${suffix}`;
  } else if (input.principalGroup === 'carboxylic_acid') {
    infix = hasMultipleBonds ? '' : 'an';
    if (hasMultipleBonds && input.multipleBondPositions) {
      const b = input.multipleBondPositions[0];
      infix = `-${b.position}-${b.type === 'ene' ? 'en' : 'yn'}`;
    }
    suffix = 'oic acid';
    coreName = `${joinedPrefixes}${isCyclicPrefix}${root}${infix}${suffix}`;
  } else if (input.principalGroup === 'aldehyde') {
    infix = 'an';
    suffix = 'al';
    coreName = `${joinedPrefixes}${isCyclicPrefix}${root}anal`;
  } else if (input.principalGroup === 'amide') {
    infix = 'an';
    suffix = 'amide';
    coreName = `${joinedPrefixes}${isCyclicPrefix}${root}anamide`;
  } else if (input.principalGroup === 'alcohol') {
    const needsLocant = input.parentCarbons >= 3 || groupPos.length > 1;
    infix = groupPos.length > 1 ? 'ane' : 'an';
    suffix = needsLocant && groupPos.length > 0 ? `-${groupPos.join(',')}-${groupMult}ol` : `${groupMult}ol`;
    coreName = `${joinedPrefixes}${isCyclicPrefix}${root}${infix}${suffix}`;
  } else if (input.principalGroup === 'ketone') {
    const needsLocant = input.parentCarbons >= 5 || groupPos.length > 1 || (groupPos.length === 1 && groupPos[0] !== 2);
    infix = groupPos.length > 1 ? 'ane' : 'an';
    suffix = needsLocant && groupPos.length > 0 ? `-${groupPos.join(',')}-${groupMult}one` : `${groupMult}one`;
    coreName = `${joinedPrefixes}${isCyclicPrefix}${root}${infix}${suffix}`;
  } else if (input.principalGroup === 'amine') {
    const needsLocant = input.parentCarbons >= 3 || groupPos.length > 1;
    infix = groupPos.length > 1 ? 'ane' : 'an';
    suffix = needsLocant && groupPos.length > 0 ? `-${groupPos.join(',')}-${groupMult}amine` : `${groupMult}amine`;
    coreName = `${joinedPrefixes}${isCyclicPrefix}${root}${infix}${suffix}`;
  }

  const finalName = coreName.replace(/--+/g, '-').trim();
  const locantSummary =
    grouped.length > 0
      ? grouped.map((g) => `${g.baseName} @ ${g.locants.join(',')}`).join(' • ')
      : groupPos.length > 0
      ? `Principal group @ ${groupPos.join(',')}`
      : 'No substituent locants needed';

  const note = input.stepNotes ?? {};

  const steps: NamingStepDetail[] = [
    {
      stepNumber: 1,
      key: 'functional_group',
      title: 'Identify the principal characteristic group',
      whatToDo: 'Scan the molecule for the highest-priority functional group.',
      whyItMatters:
        note.functional_group?.whyItMatters ??
        'A molecule can only have ONE principal suffix. Seniority determines which group becomes the suffix and which groups become prefixes.',
      example: groupMeta.example,
      commonMistake:
        note.functional_group?.commonMistake ??
        'Giving two suffixes (like “butanol-oic acid”) or letting a halogen/alkyl branch override a functional group.',
      hint:
        note.functional_group?.hint ??
        `Look closely at heteroatoms (O, N, halogens) and multiple bonds. Priority rank #${groupMeta.priorityRank}: ${groupMeta.label}.`,
      explanation:
        note.functional_group?.explanation ??
        `The highest-priority group here is ${groupMeta.label}. It wins the ending “${suffix || groupMeta.suffix}”.`,
      ruleCitation: groupMeta.ruleCitation,
      highlightRoles: ['functional', 'oxygen'],
      badge: `Principal: ${groupMeta.label}`,
      outputFragment: groupMeta.suffix.startsWith('-') ? groupMeta.suffix : `-${groupMeta.suffix.replace(/^-/, '')}`,
    },
    {
      stepNumber: 2,
      key: 'parent_chain',
      title: 'Select the appropriate parent structure',
      whatToDo: input.isAromatic
        ? 'Recognize the 6-carbon planar aromatic benzene ring as the parent structure.'
        : input.isCyclic
        ? 'Count the carbons in the saturated ring and add “cyclo-”.'
        : input.isEster
        ? 'Split across the single-bonded oxygen: the chain containing C=O is the parent acyl chain.'
        : 'Trace the longest continuous carbon chain that includes the principal functional group and multiple bonds.',
      whyItMatters:
        note.parent_chain?.whyItMatters ??
        'The parent root tells everyone the exact backbone size so two chemists always draw the same molecule.',
      example: input.isAromatic
        ? 'C₆H₅–CH₃ → methylbenzene'
        : `${input.parentCarbons} carbons → “${isCyclicPrefix}${root}-”`,
      commonMistake:
        note.parent_chain?.commonMistake ??
        'Counting only horizontally instead of bending around corners, or leaving out the C=C / –OH carbon.',
      hint:
        note.parent_chain?.hint ??
        (input.isAromatic
          ? 'The delocalized 6-carbon ring is named “benzene”.'
          : `Count carefully: the parent backbone has ${input.parentCarbons} carbons (${isCyclicPrefix}${root}-).`),
      explanation:
        note.parent_chain?.explanation ??
        (input.isAromatic
          ? 'The parent structure is the 6-carbon aromatic ring: “benzene”.'
          : `The parent structure has ${input.parentCarbons} carbon atoms, giving the root “${isCyclicPrefix}${root}-”.`),
      ruleCitation: 'IUPAC P-44 / P-52: Choose the parent structure containing the principal characteristic group.',
      highlightRoles: input.isAromatic ? ['ring'] : ['parent'],
      badge: input.isAromatic ? 'Parent: benzene ring' : `Parent: ${input.parentCarbons}C (${isCyclicPrefix}${root}-)`,
      outputFragment: `${isCyclicPrefix}${root}`,
    },
    {
      stepNumber: 3,
      key: 'numbering',
      title: 'Number the parent structure',
      whatToDo: input.isAromatic
        ? 'Assign locants around the ring to get the lowest possible number set.'
        : groupMeta.alwaysC1
        ? 'Start at the principal carbonyl/carboxyl carbon as Carbon 1.'
        : 'Compare both numbering directions and pick the lowest locant at the first point of difference.',
      whyItMatters:
        note.numbering?.whyItMatters ??
        'Numbering from the wrong end changes every locant in the name and produces an invalid IUPAC name.',
      example: 'Compare (2,2,4) vs (2,4,4): at the second number 2 < 4, so (2,2,4) wins.',
      commonMistake:
        note.numbering?.commonMistake ??
        'Always starting from the left side of the screen, or adding locants together instead of checking the first point of difference.',
      hint:
        note.numbering?.hint ??
        (groupMeta.alwaysC1
          ? 'For –COOH, –COOR, –CONH₂, and –CHO, that functional carbon is automatically C-1.'
          : 'Prioritize the principal functional group first, then multiple bonds, then substituents.'),
      explanation:
        note.numbering?.explanation ??
        (groupMeta.alwaysC1
          ? `Because ${groupMeta.label} is terminal, its carbon is locked as C-1.`
          : `Numbering follows the lowest-locant rule: ${locantSummary}.`),
      ruleCitation: 'IUPAC P-14.4: Compare locant sets term-by-term at the first point of difference.',
      highlightRoles: ['parent', 'functional', 'ring'],
      badge: locantSummary,
      outputFragment: groupPos.length ? `C-${groupPos.join(',')}` : groupMeta.alwaysC1 ? 'C-1 locked' : 'Lowest locants',
    },
    {
      stepNumber: 4,
      key: 'substituents',
      title: 'Identify substituents and demoted groups',
      whatToDo: 'List every branch, halogen, or lower-priority functional group attached to the parent structure.',
      whyItMatters:
        note.substituents?.whyItMatters ??
        'Missing a substituent or naming a demoted group as a suffix completely changes the identity of the molecule.',
      example: '–CH₃ → methyl • –CH₂CH₃ → ethyl • –Br → bromo • demoted –OH → hydroxy',
      commonMistake:
        note.substituents?.commonMistake ??
        'Counting a branch carbon as part of the parent twice, or forgetting that –OH becomes “hydroxy-” when –COOH is present.',
      hint:
        note.substituents?.hint ??
        (input.isEster
          ? `Check the group attached to the single-bonded oxygen: “${input.esterAlkyl}”.`
          : input.substituents.length > 0
          ? `Found ${input.substituents.length} substituent(s): ${input.substituents.map((s) => `${s.name} at C-${s.position}`).join(', ')}.`
          : 'No extra side branches are attached to this backbone.'),
      explanation:
        note.substituents?.explanation ??
        (input.isEster
          ? `The alkyl group on the single-bonded oxygen is “${input.esterAlkyl}”, written as the first word.`
          : input.substituents.length > 0
          ? `Attached groups: ${input.substituents.map((s) => `${s.name} (C-${s.position})`).join(', ')}.`
          : 'There are no side substituents on this molecule—only the parent chain and functional group.'),
      ruleCitation: 'IUPAC P-35: Subordinate groups and halogens are always expressed as prefixes.',
      highlightRoles: ['substituent'],
      badge: input.isEster
        ? `Alkyl word: ${input.esterAlkyl}`
        : input.substituents.length > 0
        ? `${input.substituents.length} substituent(s)`
        : 'No substituents',
      outputFragment: input.isEster
        ? input.esterAlkyl ?? ''
        : grouped.length > 0
        ? grouped.map((g) => g.baseName).join(', ')
        : 'None',
    },
    {
      stepNumber: 5,
      key: 'arrange_prefixes',
      title: 'Arrange prefixes alphabetically',
      whatToDo: 'Group identical substituents with di-/tri-/tetra- and sort base names alphabetically.',
      whyItMatters:
        note.arrange_prefixes?.whyItMatters ??
        'Even if a bromo group is at C-3 and a chloro group is at C-1, “bromo” must be written before “chloro”.',
      example: 'ethyl before dimethyl (because “e” comes before “m” — ignore “di-”).',
      commonMistake:
        note.arrange_prefixes?.commonMistake ??
        'Sorting prefixes by locant number instead of alphabetically, or alphabetizing “dimethyl” under “D”.',
      hint:
        note.arrange_prefixes?.hint ??
        'Write commas between numbers (2,4-) and hyphens between numbers and letters (3-bromo-1-chloro).',
      explanation:
        note.arrange_prefixes?.explanation ??
        (input.isEster
          ? `For esters, place the alkyl word “${input.esterAlkyl}” first, followed by a space.`
          : prefixParts.length > 0
          ? `Alphabetized prefix block: “${joinedPrefixes}”. Multiplicative prefixes (di-, tri-, tetra-) do not affect alphabetical order.`
          : 'No substituent prefixes are needed before the parent root.'),
      ruleCitation: 'IUPAC P-14.5: Arrange simple substituent prefixes alphabetically, ignoring multiplicative prefixes.',
      highlightRoles: ['substituent'],
      badge: input.isEster ? `${input.esterAlkyl} [space]` : joinedPrefixes || 'No prefix block',
      outputFragment: input.isEster ? `${input.esterAlkyl} ` : joinedPrefixes || '—',
    },
    {
      stepNumber: 6,
      key: 'suffix',
      title: 'Determine the infix and suffix',
      whatToDo: 'Attach the correct saturation infix (-an-, -en-, -yn-) and principal functional group suffix.',
      whyItMatters:
        note.suffix?.whyItMatters ??
        'The suffix defines the chemical family. Mixing up “-al” and “-ol” turns an aldehyde into an alcohol!',
      example: 'butan + -1-ol → butan-1-ol • pent + -2-ene → pent-2-ene',
      commonMistake:
        note.suffix?.commonMistake ??
        'Dropping “an” incorrectly or writing redundant “-1-” on carboxylic acids and aldehydes.',
      hint:
        note.suffix?.hint ??
        `Combine parent root “${isCyclicPrefix}${root}” with infix “${infix}” and suffix “${suffix}”.`,
      explanation:
        note.suffix?.explanation ??
        `The suffix block is “${infix}${suffix}”. ${
          groupMeta.alwaysC1
            ? 'The locant 1 is omitted because this terminal group is always C-1.'
            : 'Locants are placed immediately before the suffix they modify (modern IUPAC 2013 style).'
        }`,
      ruleCitation: 'IUPAC P-16.2 / 2013 Recommendations: Place locants directly before the syllable they describe.',
      highlightRoles: ['functional', 'oxygen'],
      badge: `Ending: ${infix}${suffix}`,
      outputFragment: `${infix}${suffix}`,
    },
    {
      stepNumber: 7,
      key: 'final',
      title: 'Assemble the final IUPAC name',
      whatToDo: 'Join all blocks with exact punctuation: commas between numbers, hyphens between numbers and letters.',
      whyItMatters:
        'A single unambiguous name allows chemists worldwide—and WAEC/JAMB/IJMB examiners—to verify your exact structure.',
      example: input.legacyName ? `Also seen in older textbooks as: ${input.legacyName}` : finalName,
      commonMistake:
        input.commonTrapName
          ? `Common trap: “${input.commonTrapName}” — ${input.commonTrapReason ?? 'breaks priority or numbering rules.'}`
          : 'Adding unnecessary spaces (only esters and “-oic acid” names contain a space).',
      hint: 'Check: no trailing hyphens, commas between digits, hyphens between digits and letters.',
      explanation: `Complete verified IUPAC name: ${finalName}.${
        input.legacyName ? ` (Older exam textbooks may also accept ${input.legacyName}.)` : ''
      }`,
      ruleCitation: 'IUPAC Blue Book (2013) preferred name format.',
      highlightRoles: ['parent', 'functional', 'substituent', 'oxygen', 'ring'],
      badge: 'Verified IUPAC Name',
      outputFragment: finalName,
    },
  ];

  return {
    supported: true,
    finalName,
    parentRoot: `${isCyclicPrefix}${root}`,
    infix,
    suffix,
    prefixes: prefixParts,
    principalPriorityRank: groupMeta.priorityRank,
    locantSummary,
    steps,
  };
}
