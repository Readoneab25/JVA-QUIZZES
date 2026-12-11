const QUESTIONS = [
  {
    "q": "The α-helix is an example of:",
    "c": [
      "Secondary protein structure",
      "Primary protein structure",
      "Quaternary protein structure",
      "Protein denaturation"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "The β-pleated sheet is an example of:",
    "c": [
      "Primary structure",
      "Tertiary structure only",
      "Secondary protein structure",
      "Quaternary structure"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "The α-helix is stabilized mainly by hydrogen bonds between:",
    "c": [
      "Adjacent R-groups only",
      "Backbone carbonyl and amide groups",
      "Two peptide carbonyl oxygens",
      "Sulphur atoms only"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "In an α-helix, hydrogen bonds commonly form between residues separated by:",
    "c": [
      "One residue",
      "Two residues",
      "Three residues",
      "Four residues"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "A β-sheet may be arranged as:",
    "c": [
      "Parallel or antiparallel strands",
      "Only circular rings",
      "Only left-handed helices",
      "Only random coils"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "β-sheets are stabilized mainly by:",
    "c": [
      "Ionic bonds between every R-group",
      "Peptide bond rotation",
      "Hydrogen bonds between neighbouring strands",
      "Glycosidic bonds"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "The tertiary structure of a protein is stabilized by interactions among:",
    "c": [
      "Only peptide bonds",
      "Side chains and the surrounding environment",
      "Only amino termini",
      "Only backbone nitrogen atoms"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "A disulphide bond forms between the side chains of two:",
    "c": [
      "Glycine residues",
      "Methionine residues",
      "Serine residues",
      "Cysteine residues"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Disulphide bonds are covalent links involving:",
    "c": [
      "Sulphur atoms",
      "Phosphate groups",
      "Aromatic rings",
      "Carboxyl groups only"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Hydrophobic interactions tend to drive non-polar side chains:",
    "c": [
      "Toward the aqueous exterior in all proteins",
      "To form peptide bonds",
      "Toward the interior of many soluble globular proteins",
      "To become charged"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Ionic interactions in proteins commonly occur between:",
    "c": [
      "Two non-polar side chains",
      "Oppositely charged groups",
      "Two peptide carbonyls only",
      "Two glycine residues"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Hydrogen bonds contribute to stabilization of:",
    "c": [
      "Only primary structure",
      "Only peptide synthesis",
      "Only quaternary structure",
      "Secondary and higher levels of structure"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Quaternary structure is present when a protein:",
    "c": [
      "Contains multiple polypeptide subunits",
      "Contains one amino acid",
      "Has no peptide bonds",
      "Is always fibrous"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Haemoglobin A is an example of a protein with:",
    "c": [
      "Only primary structure",
      "Only secondary structure",
      "Quaternary structure",
      "No subunits"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "The cooperative binding of oxygen by haemoglobin means that:",
    "c": [
      "Each binding event has no effect on others",
      "Binding at one site influences oxygen affinity at other sites",
      "Oxygen binds irreversibly",
      "Only one oxygen molecule can bind per haemoglobin"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "A globular protein is generally:",
    "c": [
      "Long and rope-like only",
      "Insoluble in every solvent",
      "Always extracellular",
      "Compact and roughly spherical"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "A fibrous protein is generally:",
    "c": [
      "Elongated and structural",
      "Spherical and highly soluble",
      "A single amino acid",
      "A nucleotide-binding enzyme only"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Membrane proteins are associated with:",
    "c": [
      "Only the nucleus",
      "Only extracellular collagen",
      "Biological membranes",
      "Only blood plasma"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Which is a common role of fibrous proteins?",
    "c": [
      "Genetic information storage",
      "Mechanical support and strength",
      "ATP synthesis by itself",
      "Hormone degradation only"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Which protein is a classic fibrous protein?",
    "c": [
      "Albumin",
      "Haemoglobin",
      "Insulin",
      "Collagen"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Which is a typical globular protein?",
    "c": [
      "Collagen",
      "Haemoglobin",
      "Keratin fibre",
      "Elastin fibre"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "The tertiary structure of a protein determines much of its:",
    "c": [
      "Biological function",
      "Amino acid alphabet",
      "Genetic code",
      "Peptide bond formula"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "A protein's conformation refers to its:",
    "c": [
      "Amino acid abbreviation",
      "Molecular weight only",
      "Three-dimensional arrangement",
      "Number of nitrogen atoms only"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "The backbone angles φ and ψ are important because they:",
    "c": [
      "Determine the amino acid's discovery date",
      "Create disulphide bonds",
      "Change amino acid identity",
      "Describe permitted polypeptide backbone conformations"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Ramachandran-type conformational restrictions arise partly from:",
    "c": [
      "Steric hindrance and peptide-bond geometry",
      "Glycosidic bonds",
      "DNA replication",
      "Fatty acid oxidation"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Which level of structure is directly determined by amino acid sequence?",
    "c": [
      "Primary",
      "Quaternary",
      "Secondary only",
      "Tertiary only"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "A protein composed of several different subunits has:",
    "c": [
      "Only primary structure",
      "Only α-helices",
      "Quaternary structure",
      "No tertiary structure in its subunits"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "The α-helix and β-sheet are both examples of:",
    "c": [
      "Protein primary structure",
      "Protein secondary structure",
      "Protein quaternary structure",
      "Protein denaturation"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "A protein's folded three-dimensional conformation is essential because it:",
    "c": [
      "Removes all peptide bonds",
      "Changes all L-amino acids to D-amino acids",
      "Eliminates side chains",
      "Enables specific biological activity"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  },
  {
    "q": "Which statement about protein structure is correct?",
    "c": [
      "Levels of structure are related, from sequence to higher-order organization",
      "Only quaternary structure matters",
      "Every protein has four subunits",
      "Secondary structure means amino acid sequence"
    ],
    "subject": "Protein Secondary, Tertiary and Quaternary Structure"
  }
];
