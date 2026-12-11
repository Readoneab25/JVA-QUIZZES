const QUESTIONS = [
  {
    "q": "Amino acids classified by whether they occur in proteins are divided into:",
    "c": [
      "Acidic and basic",
      "Polar and non-polar",
      "Essential and non-essential",
      "Protein and non-protein amino acids"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "The 20 commonly occurring protein-building amino acids are also called:",
    "c": [
      "Non-protein amino acids",
      "Standard amino acids",
      "Only ketogenic amino acids",
      "Only aromatic amino acids"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Hydroxyproline and hydroxylysine are examples of:",
    "c": [
      "Non-standard protein amino acids",
      "Non-protein amino acids",
      "Essential amino acids only",
      "Ketogenic amino acids only"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Hydroxyproline is formed from:",
    "c": [
      "Glycine",
      "Tyrosine",
      "Proline",
      "Lysine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Hydroxylysine is formed from:",
    "c": [
      "Alanine",
      "Lysine",
      "Leucine",
      "Histidine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which is listed as a non-protein amino acid?",
    "c": [
      "Citrulline",
      "Glycine",
      "Alanine",
      "Leucine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which pair consists of non-protein amino acids listed in the notes?",
    "c": [
      "Valine and leucine",
      "Serine and threonine",
      "Glycine and alanine",
      "Ornithine and citrulline"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "DOPA is classified in the notes as a:",
    "c": [
      "Standard protein amino acid",
      "Non-protein amino acid",
      "Branched-chain amino acid",
      "Sulphur-containing amino acid"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Essential amino acids are those that:",
    "c": [
      "Cannot be synthesized sufficiently by the body and must be obtained from diet",
      "Are always ketogenic",
      "Are absent from proteins",
      "Contain no nitrogen"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Non-essential amino acids are those that:",
    "c": [
      "Must always be supplied as supplements",
      "Are found only in plants",
      "Can be synthesized by the body",
      "Cannot form proteins"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which is listed among the essential amino acids in the notes?",
    "c": [
      "Glycine",
      "Alanine",
      "Glutamate",
      "Leucine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which amino acid is listed as non-essential in the notes?",
    "c": [
      "Lysine",
      "Glycine",
      "Tryptophan",
      "Methionine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Glucogenic amino acids are degraded to products that can enter:",
    "c": [
      "Glucose-forming pathways",
      "Only ketone-body pathways",
      "Only fatty-acid synthesis",
      "Only urea"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which pair is classified as exclusively ketogenic in the notes?",
    "c": [
      "Valine and glycine",
      "Tyrosine and tryptophan",
      "Lysine and leucine",
      "Serine and alanine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which amino acid is classified as both glucogenic and ketogenic in the notes?",
    "c": [
      "Lysine",
      "Leucine",
      "Glycine",
      "Isoleucine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which group contains amino acids listed as both glucogenic and ketogenic?",
    "c": [
      "Lysine, leucine and glycine",
      "Isoleucine, tyrosine, tryptophan, threonine and phenylalanine",
      "Alanine, glutamate and proline",
      "Aspartate, asparagine and serine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "The notes list which amino acid as glucogenic?",
    "c": [
      "Alanine",
      "Leucine",
      "Lysine",
      "None of these"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Amino acids with hydrocarbon side chains are classified structurally as:",
    "c": [
      "Heterocyclic",
      "Aromatic only",
      "Aliphatic",
      "Imino only"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which group is listed as aliphatic in the notes?",
    "c": [
      "Histidine, tryptophan",
      "Phenylalanine, tyrosine",
      "Proline only",
      "Alanine, glycine, valine and leucine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which pair is listed as aromatic in the notes' structural classification?",
    "c": [
      "Glycine and alanine",
      "Phenylalanine and tyrosine",
      "Histidine and tryptophan",
      "Valine and leucine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which pair is listed as heterocyclic in the notes?",
    "c": [
      "Histidine and tryptophan",
      "Alanine and glycine",
      "Aspartate and glutamate",
      "Lysine and arginine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which amino acid is placed in the imino category in the notes?",
    "c": [
      "Serine",
      "Threonine",
      "Proline",
      "Glutamine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Polar amino acids are generally soluble in:",
    "c": [
      "Non-polar solvents only",
      "Hydrocarbon solvents",
      "Oil",
      "Water or other polar solvents"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which group is listed as polar in the notes?",
    "c": [
      "Ala, Val, Leu, Phe",
      "Ser, Thr, Cys, Tyr, Asn, Gln",
      "Lys, Arg only",
      "Leu, Ile, Met only"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Non-polar amino acids are generally described as:",
    "c": [
      "Hydrophobic",
      "Strongly water-attracting",
      "Always positively charged",
      "Always negatively charged"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which pair is acidic and negatively charged at physiological pH in the notes?",
    "c": [
      "Lysine and arginine",
      "Histidine and lysine",
      "Aspartic acid and glutamic acid",
      "Glycine and alanine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which group contains basic amino acids listed in the notes?",
    "c": [
      "Aspartate and glutamate",
      "Serine and threonine",
      "Asparagine and glutamine",
      "Lysine, arginine and histidine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "The side chains of cysteine and methionine contain:",
    "c": [
      "Sulphur",
      "Phosphate",
      "Iodine",
      "Iron"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Which pair contains hydroxyl groups in their side chains, according to the notes?",
    "c": [
      "Glycine and alanine",
      "Serine and threonine",
      "Leucine and valine",
      "Lysine and arginine"
    ],
    "subject": "Amino Acid Classification"
  },
  {
    "q": "Glutamine and asparagine contain which side-chain functional group?",
    "c": [
      "Guanidinium",
      "Imidazole",
      "Amide (CONH2)",
      "Indole"
    ],
    "subject": "Amino Acid Classification"
  }
];
