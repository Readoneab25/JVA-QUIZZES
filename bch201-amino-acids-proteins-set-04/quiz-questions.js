const QUESTIONS = [
  {
    "q": "Transamination is the transfer of an amino group from an amino acid to a:",
    "c": [
      "Carbohydrate",
      "α-keto acid",
      "Fatty acid",
      "Nucleotide"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "The products of a typical transamination reaction are:",
    "c": [
      "A new amino acid and a new keto acid",
      "Only ammonia",
      "A peptide and water",
      "A ketone body and urea"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "The commonly involved α-keto acid in transamination is:",
    "c": [
      "Pyruvate only",
      "Oxaloacetate only",
      "α-Ketoglutarate",
      "Lactate"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Transamination is catalysed by enzymes called:",
    "c": [
      "Pepsins",
      "Carboxypeptidases",
      "Dehydrogenases only",
      "Aminotransferases (transaminases)"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "The cofactor required for transamination is:",
    "c": [
      "Biotin",
      "Pyridoxal phosphate (PLP)",
      "FAD only",
      "Coenzyme A"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "PLP is the active coenzyme form of:",
    "c": [
      "Vitamin B6",
      "Vitamin C",
      "Vitamin B12",
      "Vitamin D"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "The enzyme that catalyses transfer of the amino group from alanine is:",
    "c": [
      "Glutamate dehydrogenase",
      "Pepsin",
      "Alanine aminotransferase (ALT)",
      "Ninhydrin"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "The other name for alanine aminotransferase is:",
    "c": [
      "Aspartate oxidase",
      "Glutamate synthase",
      "Carboxypeptidase",
      "Alanine transaminase"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Deamination is the removal of the amino group from an amino acid, releasing:",
    "c": [
      "Ammonia",
      "Glucose",
      "Oxygen",
      "Carbon dioxide only"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Ammonia released during amino acid deamination can be used for:",
    "c": [
      "Peptide-bond formation",
      "Urea synthesis",
      "Glycogen synthesis",
      "Cholesterol synthesis"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "The two broad forms of deamination listed in the notes are:",
    "c": [
      "Hydrolytic and photolytic",
      "Simple and complex",
      "Oxidative and non-oxidative",
      "Aerobic and anaerobic"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "The amino acid most commonly undergoing oxidative deamination in the notes is:",
    "c": [
      "Alanine",
      "Glycine",
      "Leucine",
      "Glutamic acid"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Oxidative deamination couples ammonia liberation with:",
    "c": [
      "Oxidation",
      "Reduction of peptide bonds",
      "Glycosylation",
      "Hydroxylation"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Oxidative deamination of glutamate occurs mainly in:",
    "c": [
      "Nucleus and skin",
      "Mitochondria of hepatocytes and in kidneys",
      "Ribosomes only",
      "Red blood cells only"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "The enzyme catalysing oxidative deamination of glutamate is:",
    "c": [
      "Alanine aminotransferase",
      "Pepsin",
      "Glutamate dehydrogenase",
      "Glutathione reductase"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Glutamate dehydrogenase can use which coenzymes?",
    "c": [
      "PLP and biotin",
      "Vitamin C and K",
      "Coenzyme A only",
      "NAD+ or NADP+"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "A major carbon-containing product of glutamate oxidative deamination is:",
    "c": [
      "α-Ketoglutarate",
      "Acetone",
      "Lactose",
      "Cholesterol"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "The ammonia released by oxidative deamination enters the:",
    "c": [
      "TCA cycle directly",
      "Urea cycle",
      "Glycolytic pathway",
      "Pentose phosphate pathway"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "The urea formed from ammonia is ultimately excreted mainly in:",
    "c": [
      "Bile",
      "Expired air",
      "Urine",
      "Sweat only"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Ninhydrin is used as a general test for:",
    "c": [
      "All proteins only",
      "All carbohydrates",
      "Only aromatic amino acids",
      "α-amino acids"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "The typical colour produced when most α-amino acids react with ninhydrin is:",
    "c": [
      "Purple",
      "Yellow",
      "Blue-green only",
      "Colourless"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "According to the notes, the purple ninhydrin product forms through reaction involving:",
    "c": [
      "One ninhydrin molecule only",
      "Two molecules of ninhydrin",
      "Three peptide chains",
      "A haem group"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Proline gives which colour in the ninhydrin test?",
    "c": [
      "Purple",
      "Red",
      "Yellow",
      "Black"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Proline gives a different ninhydrin result because it contains a:",
    "c": [
      "Carboxyl group only",
      "Benzene ring",
      "Guanidinium group",
      "Imino/secondary amino group"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Which reaction transfers an amino group rather than releasing it as free ammonia?",
    "c": [
      "Transamination",
      "Oxidative deamination",
      "Decarboxylation",
      "Peptide hydrolysis"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Which enzyme class is associated with transamination?",
    "c": [
      "Proteases",
      "Aminotransferases",
      "Lipases",
      "Glycosidases"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Which vitamin-derived cofactor participates in alanine transamination?",
    "c": [
      "Vitamin C",
      "Vitamin B12",
      "PLP",
      "Vitamin K"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "The toxic ammonia released by oxidative deamination is directed toward:",
    "c": [
      "Direct storage in adipose tissue",
      "Conversion to collagen",
      "Conversion to glycogen",
      "Urea formation"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Which statement distinguishes oxidative deamination from transamination?",
    "c": [
      "Oxidative deamination releases ammonia, whereas transamination transfers an amino group to a keto acid",
      "Both always release free ammonia",
      "Transamination removes the carboxyl group",
      "Oxidative deamination forms peptide bonds"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  },
  {
    "q": "Which amino acid reaction produces a corresponding amine by removing CO2?",
    "c": [
      "Transamination",
      "Decarboxylation",
      "Oxidative deamination",
      "Hydroxylation"
    ],
    "subject": "Amino Acid Reactions and Ninhydrin Test"
  }
];
