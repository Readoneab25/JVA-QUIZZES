const QUESTIONS = [
  {
    "q": "Collagen is primarily classified as a:",
    "c": [
      "Globular transport protein",
      "Fibrous structural protein",
      "Membrane channel",
      "Enzyme hormone"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "The collagen molecule is characterized by a:",
    "c": [
      "Single α-helix",
      "β-barrel",
      "Triple-helical structure",
      "Random nucleotide chain"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "The repeating amino acid pattern in collagen is commonly:",
    "c": [
      "Gly-X-Y",
      "Ala-Ala-Ala only",
      "Lys-Lys-Lys",
      "Trp-X-Trp"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "In the collagen Gly-X-Y sequence, glycine occurs at:",
    "c": [
      "Every second position",
      "Every third position",
      "Only at the end",
      "Random positions"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Which modified amino acids are especially associated with collagen?",
    "c": [
      "DOPA and citrulline",
      "Tryptamine and histamine",
      "GABA and ornithine",
      "Hydroxyproline and hydroxylysine"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Vitamin C is required for collagen synthesis because it supports:",
    "c": [
      "Peptide bond hydrolysis",
      "Hydroxylation of proline and lysine residues",
      "DNA transcription",
      "Glycogen breakdown"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Deficiency of vitamin C causes:",
    "c": [
      "Scurvy",
      "Phenylketonuria",
      "Sickle cell disease",
      "Prion disease"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "A key consequence of impaired collagen formation in scurvy is:",
    "c": [
      "Increased haemoglobin oxygen affinity",
      "Excessive insulin secretion",
      "Weak connective tissue and poor wound healing",
      "Increased keratin formation"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Osteogenesis imperfecta is associated with defects involving:",
    "c": [
      "Haemoglobin chains",
      "Insulin receptors",
      "Albumin synthesis",
      "Type I collagen"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Ehlers-Danlos syndromes are a group of disorders involving abnormalities of:",
    "c": [
      "Collagen synthesis or processing",
      "Glucose transport only",
      "Haem breakdown only",
      "DNA base pairing only"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Protein folding is the process by which a polypeptide:",
    "c": [
      "Loses all amino acids",
      "Acquires its functional three-dimensional conformation",
      "Becomes a carbohydrate",
      "Is converted to DNA"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Molecular chaperones assist proteins by:",
    "c": [
      "Changing their amino acid sequence",
      "Destroying all peptide bonds",
      "Helping correct folding and limiting inappropriate aggregation",
      "Converting proteins into lipids"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Protein denaturation generally disrupts:",
    "c": [
      "Only the amino acid sequence",
      "Only peptide bond formation",
      "The genetic code",
      "Higher-order structure and biological activity"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Denaturation usually does not break:",
    "c": [
      "The primary peptide-bond sequence",
      "Every peptide bond",
      "All covalent bonds",
      "The amino acid backbone"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Which factor can cause protein denaturation?",
    "c": [
      "Only normal body temperature",
      "Heat or extreme pH",
      "Only oxygen",
      "Only glucose"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "A denatured protein may lose function because:",
    "c": [
      "Its amino acids disappear",
      "Its molecular formula becomes DNA",
      "Its specific three-dimensional shape is disrupted",
      "All nitrogen is removed"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Protein misfolding can lead to:",
    "c": [
      "Increased correct activity in every case",
      "Formation of carbohydrates",
      "Normal folding of all proteins",
      "Aggregation and cellular dysfunction"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Phosphorylation is the addition of a:",
    "c": [
      "Phosphate group",
      "Glucose polymer",
      "Sulphur atom",
      "Peptide chain"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Glycosylation is the addition of:",
    "c": [
      "A fatty acid only",
      "Carbohydrate groups",
      "A phosphate group only",
      "A haem group"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Hydroxylation involves addition of:",
    "c": [
      "A methyl group",
      "A peptide chain",
      "A hydroxyl group",
      "A nucleotide"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Proteolytic cleavage is the:",
    "c": [
      "Addition of glucose",
      "Formation of a disulphide bond",
      "Addition of phosphate",
      "Cutting of a polypeptide chain by hydrolysis"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Disulphide bond formation involves oxidation of:",
    "c": [
      "Two cysteine thiol groups",
      "Two glycine residues",
      "Two alanine methyl groups",
      "Two peptide carbonyls"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Which is an example of a post-translational modification?",
    "c": [
      "DNA replication",
      "Phosphorylation of a protein",
      "Translation initiation only",
      "RNA splicing"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Protein folding is influenced by:",
    "c": [
      "Only the protein's name",
      "Only the number of genes",
      "Amino acid sequence and cellular environment",
      "Only the colour of the solution"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "The primary structure is important for folding because it:",
    "c": [
      "Has no effect on conformation",
      "Is always identical in all proteins",
      "Determines only protein colour",
      "Contains the sequence information guiding folding"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Hydroxyproline contributes to collagen stability by:",
    "c": [
      "Supporting stabilization of the triple helix",
      "Breaking all peptide bonds",
      "Removing glycine residues",
      "Preventing all hydrogen bonding"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Which statement about collagen is correct?",
    "c": [
      "It is a globular oxygen carrier",
      "Its triple-helical structure is supported by its repeating sequence and modified residues",
      "It is a membrane receptor",
      "It contains no glycine"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Which protein modification may regulate enzyme activity by changing charge and interactions?",
    "c": [
      "Glycosylation only",
      "Hydrolysis of DNA",
      "Phosphorylation",
      "Formation of glucose"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Which statement best describes molecular chaperones?",
    "c": [
      "They provide the amino acid sequence",
      "They convert all proteins into collagen",
      "They remove all disulphide bonds",
      "They assist protein folding without becoming part of the final protein structure"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  },
  {
    "q": "Which type of interaction is particularly important in stabilizing collagen's triple helix?",
    "c": [
      "Hydrogen bonding",
      "Glycosidic bonding",
      "Phosphodiester bonding",
      "Ionic bonding to DNA"
    ],
    "subject": "Collagen, Protein Folding, Denaturation and Modifications"
  }
];
