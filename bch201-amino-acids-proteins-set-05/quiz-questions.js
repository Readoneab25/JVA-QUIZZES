const QUESTIONS = [
  {
    "q": "Proteins are polymers made from:",
    "c": [
      "Monosaccharides",
      "Amino acids",
      "Nucleotides",
      "Fatty acids"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The sequence of amino acids in a protein is called its:",
    "c": [
      "Primary structure",
      "Secondary structure",
      "Tertiary structure",
      "Quaternary structure"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "A peptide bond forms between the:",
    "c": [
      "Two R-groups",
      "Two amino groups",
      "Carboxyl group of one amino acid and amino group of another",
      "Two α-carbons"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "Formation of a peptide bond is accompanied by release of:",
    "c": [
      "Oxygen",
      "Ammonia",
      "Carbon dioxide",
      "Water"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The peptide bond is a type of:",
    "c": [
      "Glycosidic bond",
      "Amide bond",
      "Phosphodiester bond",
      "Disulphide bond"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The peptide bond has partial double-bond character due to:",
    "c": [
      "Resonance",
      "Hydrolysis",
      "Oxidation",
      "Ionization only"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "Partial double-bond character makes the peptide bond:",
    "c": [
      "Freely rotating",
      "Highly flexible",
      "Rigid with restricted rotation",
      "Negatively charged at all pH"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The atoms directly involved in the peptide bond are:",
    "c": [
      "Two α-carbons",
      "Two side-chain carbons",
      "Two amino nitrogens",
      "Carbonyl carbon and amide nitrogen"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The peptide backbone consists mainly of repeating:",
    "c": [
      "R-groups only",
      "N–Cα–C units",
      "Sulphur atoms",
      "Aromatic rings"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The φ (phi) angle describes rotation around the:",
    "c": [
      "N–Cα bond",
      "Cα–C carbonyl bond",
      "Peptide C–N bond",
      "Disulphide bond"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The ψ (psi) angle describes rotation around the:",
    "c": [
      "Peptide C–N bond",
      "Side-chain bond only",
      "Cα–carbonyl C bond",
      "Disulphide bond"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The peptide bond itself has:",
    "c": [
      "Unrestricted rotation",
      "Rotation only at high pH",
      "Rotation around the R-group",
      "Restricted rotation"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "A peptide chain is conventionally written from:",
    "c": [
      "C-terminus to N-terminus",
      "N-terminus to C-terminus",
      "Side chain to backbone",
      "Largest residue to smallest"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The free amino end of a peptide is called the:",
    "c": [
      "N-terminus",
      "C-terminus",
      "α-helix",
      "Residue end"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The free carboxyl end of a peptide is called the:",
    "c": [
      "N-terminus",
      "Side-chain end",
      "C-terminus",
      "Peptide centre"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "An amino acid incorporated into a peptide chain is referred to as a:",
    "c": [
      "Monomeric sugar",
      "Nucleotide",
      "Fatty acid",
      "Residue"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "A short chain containing a small number of amino acid residues is a:",
    "c": [
      "Polysaccharide",
      "Oligopeptide",
      "Nucleic acid",
      "Triglyceride"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "A long chain of amino acid residues is commonly called a:",
    "c": [
      "Polypeptide",
      "Disaccharide",
      "Phospholipid",
      "Nucleotide"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "A protein may contain:",
    "c": [
      "Only one amino acid",
      "Only two residues",
      "One or more polypeptide chains",
      "Only free amino acids"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The primary structure of a protein is its:",
    "c": [
      "Three-dimensional shape",
      "Subunit arrangement",
      "Helical pattern",
      "Linear amino acid sequence"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The secondary structure of a protein refers mainly to:",
    "c": [
      "Local folding patterns of the polypeptide backbone",
      "The exact amino acid sequence",
      "The number of subunits",
      "The protein's cellular location"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The tertiary structure refers to:",
    "c": [
      "Amino acid sequence only",
      "Overall three-dimensional folding of one polypeptide chain",
      "Association of multiple polypeptide chains only",
      "Peptide-bond formation"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The quaternary structure refers to:",
    "c": [
      "The order of amino acids",
      "The α-helix only",
      "Association of multiple polypeptide subunits",
      "Only disulphide bonds"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "Which protein structure level is present even in a single-chain protein?",
    "c": [
      "Quaternary only",
      "No structure",
      "Only secondary",
      "Primary"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "A change in amino acid sequence directly changes the:",
    "c": [
      "Primary structure",
      "Quaternary structure only",
      "Solubility only",
      "Molecular mass of water"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The arrangement of amino acids in a protein is conventionally described using:",
    "c": [
      "The R-group alone",
      "One-letter or three-letter amino acid codes",
      "Only molecular formulas",
      "Only DNA codons"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "Which statement best distinguishes a peptide from a free amino acid?",
    "c": [
      "A peptide has no amino groups",
      "A peptide contains no carbon",
      "A peptide contains amino acid residues linked by peptide bonds",
      "A peptide is always a carbohydrate"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "A dipeptide contains:",
    "c": [
      "One residue",
      "Three residues",
      "Four residues",
      "Two amino acid residues"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "A tripeptide contains:",
    "c": [
      "Three amino acid residues",
      "Two residues",
      "Four residues",
      "One residue"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  },
  {
    "q": "The peptide bond links amino acid residues into:",
    "c": [
      "A lipid bilayer",
      "A polypeptide chain",
      "A nucleotide sequence",
      "A glycogen branch"
    ],
    "subject": "Peptide Bonds and Fundamentals of Protein Structure"
  }
];
