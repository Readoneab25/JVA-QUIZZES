const QUESTIONS = [
  {
    "q": "How many amino acids are commonly used as protein building blocks?",
    "c": [
      "10",
      "20",
      "30",
      "300"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The remaining naturally occurring amino acids may occur:",
    "c": [
      "Only in DNA",
      "Only in collagen",
      "Free in cells or combined with non-protein compounds",
      "Only in plasma proteins"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "Amino acids incorporated into standard proteins are predominantly:",
    "c": [
      "L-amino acids",
      "D-amino acids",
      "Both equally",
      "Neither D nor L"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "An α-amino acid has its amino group attached to the:",
    "c": [
      "R-group only",
      "Carboxyl oxygen",
      "Terminal carbon",
      "Central α-carbon"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "Which groups are attached to the α-carbon in a general amino acid?",
    "c": [
      "Phosphate, sugar and base",
      "Amino group, carboxyl group, hydrogen and R-group",
      "Two amino groups and two carboxyl groups",
      "Only hydrogen and R-group"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The amino group is commonly represented as:",
    "c": [
      "–COOH",
      "–CH3",
      "–NH2",
      "–OH"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The carboxyl group is represented as:",
    "c": [
      "–COOH",
      "–NH2",
      "–SH",
      "–PO4"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The part that differs among standard amino acids is the:",
    "c": [
      "Amino group",
      "Carboxyl group",
      "α-carbon",
      "R-group"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The R-group is also called the:",
    "c": [
      "Peptide bond",
      "Side chain",
      "Backbone",
      "Amino terminus"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "Which amino acid has hydrogen as its R-group?",
    "c": [
      "Alanine",
      "Valine",
      "Glycine",
      "Leucine"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The simplest and smallest amino acid is:",
    "c": [
      "Glycine",
      "Tryptophan",
      "Arginine",
      "Phenylalanine"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "Which amino acid has a cyclic structure that can introduce a kink in a peptide chain?",
    "c": [
      "Serine",
      "Alanine",
      "Glutamate",
      "Proline"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The first of the 20 standard amino acids discovered, according to the notes, was:",
    "c": [
      "Threonine",
      "Asparagine",
      "Glycine",
      "Methionine"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The year given for discovery of asparagine is:",
    "c": [
      "1938",
      "1901",
      "1806",
      "1950"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The last of the 20 standard amino acids discovered, according to the notes, was:",
    "c": [
      "Threonine",
      "Asparagine",
      "Alanine",
      "Glycine"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The year given for discovery of threonine is:",
    "c": [
      "1806",
      "1920",
      "1905",
      "1938"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The three-letter abbreviation for glycine is:",
    "c": [
      "Ala",
      "Gly",
      "Ile",
      "Glu"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The three-letter abbreviation for alanine is:",
    "c": [
      "Gly",
      "Ile",
      "Ala",
      "Leu"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The three-letter abbreviation for isoleucine is:",
    "c": [
      "Ile",
      "Leu",
      "Val",
      "Thr"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "In a standard Fischer projection, an L-amino acid has its amino group on the:",
    "c": [
      "Right",
      "Top",
      "Bottom",
      "Left"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "In a standard Fischer projection, a D-amino acid has its amino group on the:",
    "c": [
      "Left",
      "Right",
      "Top",
      "Bottom"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "A carbon attached to four different groups is described as:",
    "c": [
      "Achiral",
      "Aromatic",
      "Asymmetric or chiral",
      "Peptide-linked"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "Which standard amino acid lacks an asymmetric α-carbon because its R-group is hydrogen?",
    "c": [
      "Glycine",
      "Alanine",
      "Valine",
      "Serine"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "Optical activity refers to the ability to:",
    "c": [
      "Absorb all visible light",
      "Form peptide bonds",
      "Change pH",
      "Rotate the plane of polarized light"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "A dextrorotatory compound rotates plane-polarized light:",
    "c": [
      "To the left",
      "To the right",
      "Not at all",
      "Only vertically"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "A levorotatory compound rotates plane-polarized light:",
    "c": [
      "To the right",
      "In both directions equally",
      "To the left",
      "Only horizontally"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The symbols commonly used for dextrorotatory rotation are:",
    "c": [
      "d or +",
      "l or −",
      "D or L only",
      "α or β"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "The symbols commonly used for levorotatory rotation are:",
    "c": [
      "D or +",
      "d or +",
      "α or β",
      "l or −"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "Which statement about D/L configuration and optical rotation is correct?",
    "c": [
      "Every D-form is dextrorotatory",
      "D/L configuration does not by itself determine optical rotation direction",
      "Every L-form is levorotatory",
      "D/L and +/− mean exactly the same thing"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  },
  {
    "q": "Optical rotation may be influenced by:",
    "c": [
      "Only molecular mass",
      "Only amino-group position",
      "Side chain, temperature and solution pH",
      "Only peptide-bond number"
    ],
    "subject": "Amino Acid Structure and Stereochemistry"
  }
];
