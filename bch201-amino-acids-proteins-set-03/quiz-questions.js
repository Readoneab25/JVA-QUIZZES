const QUESTIONS = [
  {
    "q": "An amino acid can act as an acid or a base because it contains:",
    "c": [
      "Only hydrocarbon groups",
      "Both amino and carboxyl groups",
      "Only a sulphur group",
      "Only an aromatic ring"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "A substance capable of acting as either an acid or a base is described as:",
    "c": [
      "Amphoteric (ampholyte)",
      "Hydrophobic",
      "Aromatic",
      "Non-ionizable"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "In an alkaline solution, an amino acid tends to:",
    "c": [
      "Accept a proton from environment",
      "Remain permanently neutral",
      "Form a peptide bond",
      "Donate a proton to environment"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "In an acidic solution, an amino acid tends to:",
    "c": [
      "Donate all its electrons",
      "Accept a proton",
      "Lose its carbon skeleton",
      "Become a ketone body"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "A zwitterion carries:",
    "c": [
      "Only a positive charge",
      "Only a negative charge",
      "Both positive and negative charges in the same molecule",
      "No ionizable groups"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "At the isoelectric pH (pI), an amino acid has:",
    "c": [
      "Zero net charge",
      "A permanent +2 charge",
      "A permanent −2 charge",
      "No ionizable groups"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "At its isoelectric pH, an amino acid has:",
    "c": [
      "Only uncharged molecules",
      "Only positive ions",
      "Only negative ions",
      "Equal positive and negative charge contributions, giving zero net charge"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "All amino acids have:",
    "c": [
      "The same pI value",
      "An isoelectric pH",
      "No ionizable groups",
      "The same side chain"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Ionization of amino acids and proteins influences:",
    "c": [
      "Only colour",
      "Only molecular weight",
      "Solubility, electrophoretic mobility, charge and buffering",
      "Only taste"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Which amino acid is described as having a guanidinium group?",
    "c": [
      "Arginine",
      "Histidine",
      "Tryptophan",
      "Tyrosine"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Histidine contains which special ring?",
    "c": [
      "Indole",
      "Benzene",
      "Pyrrolidine",
      "Imidazole"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Tryptophan contains which special ring system?",
    "c": [
      "Phenol",
      "Indole",
      "Guanidinium",
      "Imidazole"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Phenylalanine contains which characteristic side-chain group?",
    "c": [
      "Thiol",
      "Amide",
      "Benzene ring",
      "Guanidinium"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Tyrosine contains which special functional group?",
    "c": [
      "Phenol",
      "Indole",
      "Imidazole",
      "Guanidinium"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Proline contains which ring structure?",
    "c": [
      "Benzene",
      "Indole",
      "Imidazole",
      "Pyrrolidine"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "The side chain of arginine contains a:",
    "c": [
      "Phenol group",
      "Guanidinium group",
      "Thiol group",
      "Amide group"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "The side chains of glutamine and asparagine contain:",
    "c": [
      "Amide groups",
      "Guanidinium groups",
      "Indole rings",
      "Thiol groups"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "The notes describe which amino acids as having a sweet taste?",
    "c": [
      "Leucine and isoleucine",
      "Aspartate and glutamate",
      "Glycine, serine and alanine",
      "Only lysine"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Which amino acid is listed among those with a bitter taste?",
    "c": [
      "Glycine",
      "Serine",
      "Alanine",
      "Isoleucine"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Which statement about amino acid colour is given in the notes?",
    "c": [
      "All are brightly coloured",
      "They are colourless",
      "Only aromatic amino acids are coloured",
      "They are naturally blue"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Most amino acids are described as soluble in:",
    "c": [
      "Water and alcohol, although some are less soluble",
      "Only petroleum ether",
      "Only benzene",
      "No solvent"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "The notes state that glycine and leucine have:",
    "c": [
      "Very low melting points",
      "No melting point",
      "Melting points above 200°C",
      "Melting points below 0°C"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Amino acid decarboxylation involves removal of:",
    "c": [
      "Amino group",
      "Sulphur atom",
      "Phosphate group",
      "Carboxyl group"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Decarboxylation of histidine produces:",
    "c": [
      "Histamine",
      "Tyramine",
      "Tryptamine",
      "GABA"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Decarboxylation of tyrosine produces:",
    "c": [
      "Histamine",
      "Tyramine",
      "GABA",
      "Tryptamine"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Decarboxylation of tryptophan produces:",
    "c": [
      "GABA",
      "Histamine",
      "Tryptamine",
      "Tyramine"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Decarboxylation of glutamic acid produces:",
    "c": [
      "Histamine",
      "Tyramine",
      "Tryptamine",
      "Gamma-aminobutyric acid (GABA)"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Which amino acid is the precursor of tyrosine, according to the notes?",
    "c": [
      "Phenylalanine",
      "Glycine",
      "Leucine",
      "Lysine"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Which amino acid contributes sulphur for cysteine synthesis, according to the notes?",
    "c": [
      "Valine",
      "Methionine",
      "Alanine",
      "Tyrosine"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  },
  {
    "q": "Which statement best describes the effect of side-chain variation?",
    "c": [
      "It has no influence on amino acid properties",
      "It changes only the amino-group formula",
      "It influences solubility, polarity and charge behaviour",
      "It makes every amino acid aromatic"
    ],
    "subject": "Amino Acid Properties and Special Functional Groups"
  }
];
