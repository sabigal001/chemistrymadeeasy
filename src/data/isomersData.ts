import type { IsomerCategoryModel } from '../types';

export const ISOMERS_DATA: IsomerCategoryModel[] = [
  {
    id: 'chain-isomerism',
    type: 'Chain',
    title: 'Chain Isomerism',
    subtitle: 'Same formula, different carbon skeleton branching',
    molecularFormula: 'C₄H₁₀',
    conceptSummary:
      'Chain isomers share the exact same molecular formula (C₄H₁₀), but their carbon backbones are connected differently—linear vs branched.',
    whyAreTheyIsomers:
      'Both molecules contain exactly 4 carbons and 10 hydrogens. In butane, all 4 carbons form one continuous chain; in 2-methylpropane, 3 carbons form the parent chain with the 4th carbon attached as a methyl branch.',
    keyRule:
      'Look at the longest continuous carbon chain length. Different parent chain lengths with the same formula = chain isomers.',
    educationalInsight:
      'Branching lowers boiling points in alkanes because rounder, branched molecules have less surface contact area for London dispersion forces.',
    differences: [
      { aspect: 'Parent chain length', a: '4 carbons (butane)', b: '3 carbons (propane)' },
      { aspect: 'Branching', a: 'Unbranched straight chain', b: 'One methyl branch at C-2' },
      { aspect: 'Boiling point', a: '−0.5 °C (higher)', b: '−11.7 °C (lower)' },
    ],
    compoundA: {
      name: 'butane',
      condensed: 'CH₃–CH₂–CH₂–CH₃',
      structuralType: 'Straight continuous 4-carbon chain',
      boilingPoint: '−0.5 °C',
      polarity: 'Non-polar',
      notes: 'Extended shape packs more closely, giving stronger intermolecular dispersion forces.',
      diagramKey: 'butane',
    },
    compoundB: {
      name: '2-methylpropane',
      condensed: 'CH₃–CH(CH₃)–CH₃',
      structuralType: 'Branched 3-carbon chain + methyl group',
      boilingPoint: '−11.7 °C',
      polarity: 'Non-polar',
      notes: 'More compact spherical shape reduces contact area between neighbouring molecules.',
      diagramKey: 'isobutane',
    },
    checkQuestion: {
      question: 'Why does 2-methylpropane have a lower boiling point than butane?',
      options: [
        'It has fewer carbon atoms than butane',
        'Branching lowers surface contact area, weakening London dispersion forces',
        'It contains hydrogen bonding',
      ],
      correctIndex: 1,
      explanation:
        'Both molecules have formula C₄H₁₀, so both have the same mass. Branching reduces surface area contact, weakening dispersion forces and lowering the boiling point.',
    },
  },
  {
    id: 'position-isomerism',
    type: 'Position',
    title: 'Position Isomerism',
    subtitle: 'Same skeleton and group, different locant number',
    molecularFormula: 'C₃H₈O',
    conceptSummary:
      'Position isomers share the same carbon backbone and the exact same functional group, but the group sits on a different carbon atom.',
    whyAreTheyIsomers:
      'Both propan-1-ol and propan-2-ol have formula C₃H₈O and a 3-carbon chain with an –OH group. Moving the –OH from C-1 (end) to C-2 (middle) changes it from a primary (1°) to a secondary (2°) alcohol.',
    keyRule:
      'Same parent chain length + same functional group + different locant number = position isomers.',
    educationalInsight:
      'Changing the –OH position changes oxidation products: primary alcohols oxidize to aldehydes/acids, while secondary alcohols oxidize to ketones.',
    differences: [
      { aspect: '–OH locant', a: 'Carbon 1 (terminal)', b: 'Carbon 2 (internal)' },
      { aspect: 'Classification', a: 'Primary (1°) alcohol', b: 'Secondary (2°) alcohol' },
      { aspect: 'Oxidation product', a: 'Propanal → propanoic acid', b: 'Propanone (ketone)' },
    ],
    compoundA: {
      name: 'propan-1-ol',
      condensed: 'CH₃–CH₂–CH₂–OH',
      structuralType: 'Primary (1°) alcohol',
      boilingPoint: '97.2 °C',
      polarity: 'Polar (H-bonding)',
      notes: 'Terminal –OH group allows stronger intermolecular packing and hydrogen bonding.',
      diagramKey: 'propan-1-ol',
    },
    compoundB: {
      name: 'propan-2-ol',
      condensed: 'CH₃–CH(OH)–CH₃',
      structuralType: 'Secondary (2°) alcohol',
      boilingPoint: '82.6 °C',
      polarity: 'Polar (H-bonding)',
      notes: 'Internal –OH is more sterically shielded by two flanking methyl groups.',
      diagramKey: 'propan-2-ol',
    },
    checkQuestion: {
      question: 'Which property changes when –OH moves from C-1 to C-2 in propanol?',
      options: [
        'Its molecular formula changes',
        'Its functional group changes to an ether',
        'It changes from a primary (1°) to a secondary (2°) alcohol',
      ],
      correctIndex: 2,
      explanation:
        'Moving –OH from C-1 to C-2 preserves both formula (C₃H₈O) and the alcohol group, but changes its carbon classification and oxidation product.',
    },
  },
  {
    id: 'functional-group-isomerism',
    type: 'Functional Group',
    title: 'Functional Group Isomerism',
    subtitle: 'Same formula, completely different chemical families',
    molecularFormula: 'C₂H₆O',
    conceptSummary:
      'Functional group isomers share a molecular formula but belong to completely different homologous series with distinct reactions and physical states.',
    whyAreTheyIsomers:
      'Ethanol (CH₃CH₂OH) and methoxymethane (CH₃OCH₃) both have 2 carbons, 6 hydrogens, and 1 oxygen. Ethanol has an –OH hydroxyl group, while methoxymethane has an internal C–O–C ether linkage.',
    keyRule:
      'Classic pairs: alcohol ↔ ether (CₙH₂ₙ₊₂O), aldehyde ↔ ketone (CₙH₂ₙO), carboxylic acid ↔ ester (CₙH₂ₙO₂).',
    educationalInsight:
      'Because ethanol forms strong O–H···O hydrogen bonds, it is a liquid at room temperature (bp 78.3 °C), while methoxymethane is a gas (bp −24.0 °C).',
    differences: [
      { aspect: 'Functional group', a: 'Hydroxyl (–OH)', b: 'Ether linkage (C–O–C)' },
      { aspect: 'State at 25 °C', a: 'Liquid (bp 78.3 °C)', b: 'Gas (bp −24.0 °C)' },
      { aspect: 'Reaction with Na', a: 'Evolves H₂ gas', b: 'No reaction' },
    ],
    compoundA: {
      name: 'ethanol',
      condensed: 'CH₃–CH₂–OH',
      structuralType: 'Alcohol (homologous series: alkanols)',
      boilingPoint: '78.3 °C',
      polarity: 'Strongly polar (H-bond donor & acceptor)',
      notes: 'O–H bond enables hydrogen bonding between molecules and reacts vigorously with sodium.',
      diagramKey: 'ethanol',
    },
    compoundB: {
      name: 'methoxymethane',
      condensed: 'CH₃–O–CH₃',
      structuralType: 'Ether (C–O–C oxygen bridge)',
      boilingPoint: '−24.0 °C',
      polarity: 'Weakly polar (no O–H bond)',
      notes: 'Cannot donate hydrogen bonds to itself, so its boiling point is over 100 °C lower.',
      diagramKey: 'methoxymethane',
    },
    checkQuestion: {
      question: 'Why is ethanol a liquid while methoxymethane is a gas at room temperature?',
      options: [
        'Ethanol has a higher molar mass',
        'Ethanol forms intermolecular hydrogen bonds through its –OH group',
        'Methoxymethane contains double bonds',
      ],
      correctIndex: 1,
      explanation:
        'Both have identical molar mass (46 g/mol). Ethanol has an O–H bond that forms strong hydrogen bonds, dramatically raising its boiling point.',
    },
  },
  {
    id: 'geometrical-isomerism',
    type: 'Geometrical',
    title: 'Geometrical Isomerism (Cis/Trans & E/Z)',
    subtitle: 'Restricted rotation around a rigid C=C double bond',
    molecularFormula: 'C₄H₈',
    conceptSummary:
      'Geometrical (diastereomeric) isomers have identical atom connectivity, but groups sit in fixed positions on the same or opposite sides of a rigid double bond.',
    whyAreTheyIsomers:
      'The pi (π) bond in C=C prevents free rotation at room temperature. In cis-but-2-ene ((Z)-but-2-ene), both –CH₃ groups sit on the same side. In trans-but-2-ene ((E)-but-2-ene), they sit across from each other.',
    keyRule:
      'Two requirements: (1) restricted rotation (e.g. C=C) AND (2) two DIFFERENT groups attached to each double-bonded carbon.',
    educationalInsight:
      'Use E/Z (Cahn–Ingold–Prelog priority) for general alkenes: Z = Zusammen (higher-priority groups on the same side), E = Entgegen (opposite sides).',
    differences: [
      { aspect: 'Methyl orientation', a: 'Same side (cis / Z)', b: 'Opposite sides (trans / E)' },
      { aspect: 'Molecular polarity', a: 'Polar (dipoles reinforce)', b: 'Non-polar (dipoles cancel)' },
      { aspect: 'Boiling point / Melting point', a: 'bp 3.7 °C / mp −139 °C', b: 'bp 0.9 °C / mp −106 °C' },
    ],
    compoundA: {
      name: 'cis-but-2-ene  [(Z)-but-2-ene]',
      condensed: 'CH₃(H)C=C(H)CH₃  (same side)',
      structuralType: 'Cis / Z diastereomer',
      boilingPoint: '3.7 °C',
      meltingPoint: '−139 °C',
      polarity: 'Polar net dipole',
      notes: 'Both –CH₃ groups sit on the top side of the double bond axis, reinforcing polarity.',
      diagramKey: 'cis-but-2-ene',
    },
    compoundB: {
      name: 'trans-but-2-ene  [(E)-but-2-ene]',
      condensed: 'CH₃(H)C=C(CH₃)H  (opposite sides)',
      structuralType: 'Trans / E diastereomer',
      boilingPoint: '0.9 °C',
      meltingPoint: '−106 °C',
      polarity: 'Non-polar (symmetric)',
      notes: 'Symmetric arrangement cancels dipoles (lower bp) but packs better into a solid crystal (higher mp).',
      diagramKey: 'trans-but-2-ene',
    },
    checkQuestion: {
      question: 'Which alkene CANNOT exhibit cis/trans (geometrical) isomerism?',
      options: ['but-2-ene', 'pent-2-ene', 'but-1-ene'],
      correctIndex: 2,
      explanation:
        'In but-1-ene (CH₂=CH–CH₂CH₃), C-1 carries two identical hydrogen atoms, violating the requirement that each C=C carbon must carry two different groups.',
    },
  },
  {
    id: 'optical-isomerism',
    type: 'Optical',
    title: 'Optical Isomerism (Enantiomers)',
    subtitle: 'Non-superimposable mirror images around a chiral centre',
    molecularFormula: 'C₄H₉Cl',
    conceptSummary:
      'Enantiomers are stereoisomers that are exact mirror images of each other but cannot be laid flat on top of one another—just like your left and right hands.',
    whyAreTheyIsomers:
      'In 2-chlorobutane, Carbon 2 is bonded to four DIFFERENT groups: –H, –Cl, –CH₃, and –CH₂CH₃. That makes C-2 a chiral (asymmetric) centre producing two distinct 3D configurations: (S) and (R).',
    keyRule:
      'Spot a carbon bonded to 4 completely different atoms/groups (C*). Enantiomers rotate plane-polarized light equally in opposite directions.',
    educationalInsight:
      'An equal 50:50 mixture of (R) and (S) enantiomers is called a racemic mixture (racemate) and shows zero net optical rotation.',
    differences: [
      { aspect: '3D configuration at C-2', a: '(S)-configuration', b: '(R)-configuration (mirror image)' },
      { aspect: 'Boiling point', a: '68 °C (identical)', b: '68 °C (identical)' },
      { aspect: 'Plane-polarized light', a: 'Rotates one direction', b: 'Rotates opposite direction' },
    ],
    compoundA: {
      name: '(S)-2-chlorobutane',
      condensed: 'CH₃–C*H(Cl)–CH₂–CH₃',
      structuralType: 'Chiral enantiomer (non-superimposable)',
      boilingPoint: '68 °C',
      polarity: 'Polar',
      notes: 'Solid wedge = bond pointing toward you; dashed wedge = bond pointing away from you.',
      diagramKey: 's-2-chlorobutane',
    },
    compoundB: {
      name: '(R)-2-chlorobutane',
      condensed: 'CH₃–C*H(Cl)–CH₂–CH₃',
      structuralType: 'Mirror-image enantiomer',
      boilingPoint: '68 °C',
      polarity: 'Polar',
      notes: 'Reflects (S)-2-chlorobutane across the dashed mirror plane; cannot be superimposed by rotation.',
      diagramKey: 'r-2-chlorobutane',
    },
    checkQuestion: {
      question: 'Which feature makes a carbon atom a chiral centre?',
      options: [
        'It forms a double bond to oxygen',
        'It is bonded to four different atoms or groups',
        'It is part of a benzene ring',
      ],
      correctIndex: 1,
      explanation:
        'A tetrahedral (sp³) carbon bonded to four distinct substituents lacks a plane of symmetry and generates a pair of non-superimposable mirror images (enantiomers).',
    },
  },
];
