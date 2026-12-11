const QUESTIONS = [
  {
    "q": "Haemoglobin A is a protein whose major role is:",
    "c": [
      "Oxygen transport in blood",
      "Collagen synthesis",
      "Glucose storage",
      "DNA replication"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Cooperative oxygen binding in haemoglobin is an example of:",
    "c": [
      "Protein denaturation",
      "Allosteric behaviour",
      "Peptide hydrolysis",
      "Glycosylation"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Glutathione in its reduced form is abbreviated:",
    "c": [
      "GSSG",
      "GABA",
      "GSH",
      "GDH"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "The oxidized form of glutathione is:",
    "c": [
      "GSH",
      "Gly-Gly",
      "GTP",
      "GSSG"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Glutathione peroxidase (GPx) helps protect cells by:",
    "c": [
      "Reducing peroxides using reduced glutathione",
      "Synthesizing collagen",
      "Digesting dietary protein",
      "Producing insulin"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Glutathione reductase converts:",
    "c": [
      "GSH to amino acids",
      "GSSG back to GSH",
      "Glutamate to glucose",
      "Insulin to proinsulin"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Glutathione reductase uses which reducing cofactor?",
    "c": [
      "ATP",
      "FADH2 only",
      "NADPH",
      "Vitamin C only"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Insulin is initially synthesized as:",
    "c": [
      "Mature insulin only",
      "Oxytocin",
      "Angiotensin II",
      "Preproinsulin"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Proinsulin is processed to produce:",
    "c": [
      "Insulin and C-peptide",
      "Glucagon and glucose",
      "Haemoglobin and heme",
      "Albumin and globulin"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "The principal metabolic effect of insulin is to:",
    "c": [
      "Increase blood glucose in all tissues",
      "Promote glucose uptake and storage in responsive tissues",
      "Block all protein synthesis",
      "Stimulate glycogen breakdown in liver"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Oxytocin is a:",
    "c": [
      "Fibrous protein",
      "Plasma transport protein",
      "Peptide hormone",
      "Membrane lipid"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Angiotensin II is a:",
    "c": [
      "Structural collagen protein",
      "Peptide hormone involved in blood pressure regulation",
      "Haem protein",
      "Digestive enzyme"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Protein digestion begins in the stomach with the action of:",
    "c": [
      "Pepsin",
      "Trypsin",
      "Chymotrypsin",
      "Aminotransferase"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Hydrochloric acid in the stomach helps protein digestion by:",
    "c": [
      "Synthesizing peptide bonds",
      "Denaturing proteins and supporting pepsin activation",
      "Absorbing amino acids into blood",
      "Converting amino acids into glucose"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Pepsin is secreted initially as:",
    "c": [
      "Trypsinogen",
      "Chymotrypsinogen",
      "Pepsinogen",
      "Proinsulin"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Pancreatic proteases are released into the small intestine largely as:",
    "c": [
      "Active enzymes only",
      "Free amino acids",
      "Hormones",
      "Inactive zymogens"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Trypsinogen is activated in the small intestine by:",
    "c": [
      "Enteropeptidase",
      "Pepsin",
      "Insulin",
      "Glutathione reductase"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Trypsin activates other pancreatic protease zymogens, including:",
    "c": [
      "Amylase and lipase",
      "Chymotrypsinogen and procarboxypeptidases",
      "Pepsinogen only",
      "Insulin and glucagon"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Brush-border peptidases act at the:",
    "c": [
      "Stomach lumen",
      "Liver sinusoids",
      "Small-intestinal epithelial surface",
      "Kidney glomerulus"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "The PepT1 transporter primarily transports:",
    "c": [
      "Free fatty acids",
      "Glucose and galactose",
      "Whole proteins",
      "Di- and tripeptides"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Absorbed amino acids enter the:",
    "c": [
      "Portal circulation and travel to the liver",
      "Lymphatic vessels as chylomicrons",
      "Bile duct",
      "Pulmonary artery directly"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Sickle cell disease is caused by a mutation affecting:",
    "c": [
      "Collagen type I",
      "The β-globin chain of haemoglobin",
      "Insulin",
      "Glutathione peroxidase"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "The classic sickle haemoglobin change involves substitution of:",
    "c": [
      "Glycine for alanine",
      "Lysine for arginine",
      "Valine for glutamic acid at position 6 of β-globin",
      "Tyrosine for phenylalanine"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Phenylketonuria (PKU) is commonly associated with deficiency of:",
    "c": [
      "Glutamate dehydrogenase",
      "Pepsin",
      "Collagen hydroxylase",
      "Phenylalanine hydroxylase"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "In untreated PKU, phenylalanine can accumulate and affect:",
    "c": [
      "The nervous system and brain development",
      "Only collagen in skin",
      "Only red-cell membranes",
      "Only pancreatic digestion"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Prion diseases are associated with:",
    "c": [
      "Abnormal protein conformations that can promote misfolding",
      "A deficiency of vitamin C only",
      "A mutation in insulin only",
      "Failure of peptide bond formation in all proteins"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Alpha-1 antitrypsin is a:",
    "c": [
      "Structural carbohydrate",
      "Peptide hormone",
      "Protease inhibitor",
      "Digestive lipase"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Alpha-1 antitrypsin deficiency can lead to damage involving the:",
    "c": [
      "Thyroid and pancreas only",
      "Bone marrow only",
      "Skin pigment only",
      "Liver and lungs"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Which statement best describes protein biological roles?",
    "c": [
      "Proteins function in transport, catalysis, structure, signalling and defence",
      "Proteins only provide energy",
      "Proteins only store genetic information",
      "Proteins have no regulatory roles"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  },
  {
    "q": "Dietary proteins are ultimately digested into absorbable units that include:",
    "c": [
      "Only intact proteins",
      "Amino acids and small peptides",
      "Only nucleotides",
      "Only fatty acids"
    ],
    "subject": "Protein Functions, Metabolism, Digestion and Clinical Conditions"
  }
];
