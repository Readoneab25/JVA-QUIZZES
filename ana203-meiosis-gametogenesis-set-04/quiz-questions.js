const QUESTIONS = [
  {
    "q": "The epidermis is derived primarily from:",
    "c": [
      "Endoderm",
      "Mesoderm",
      "Ectoderm",
      "Extraembryonic mesoderm"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The epithelial lining of most of the digestive tract is derived primarily from:",
    "c": [
      "Endoderm",
      "Ectoderm",
      "Neural crest",
      "Paraxial mesoderm"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The epithelial lining of the respiratory tract is derived primarily from:",
    "c": [
      "Ectoderm",
      "Endoderm",
      "Neural crest",
      "Intermediate mesoderm"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The parenchyma of the liver is derived from:",
    "c": [
      "Surface ectoderm",
      "Paraxial mesoderm",
      "Neural crest",
      "Endoderm"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The epithelial component of the pancreas develops from:",
    "c": [
      "Endoderm",
      "Ectoderm",
      "Neural crest",
      "Lateral plate mesoderm"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Which group includes endoderm-derived glandular parenchyma?",
    "c": [
      "Adrenal cortex, kidney and gonads",
      "Liver, pancreas, thyroid and parathyroid",
      "Epidermis, lens and inner ear",
      "Bone, cartilage and skeletal muscle"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The epithelial lining of the tympanic cavity and Eustachian tube is derived from:",
    "c": [
      "Mesoderm",
      "Neural crest",
      "Endoderm",
      "Surface ectoderm"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Most of the urinary bladder epithelium is derived from:",
    "c": [
      "Ectoderm",
      "Neural crest",
      "Paraxial mesoderm",
      "Endoderm"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The anterior pituitary develops from:",
    "c": [
      "Oral ectoderm via Rathke pouch",
      "Endoderm of foregut",
      "Neural crest",
      "Somatic mesoderm"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Rathke pouch gives rise to the:",
    "c": [
      "Posterior pituitary only",
      "Anterior pituitary",
      "Adrenal medulla",
      "Thyroid"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The lens of the eye develops from the:",
    "c": [
      "Otic placode",
      "Neural crest",
      "Lens placode",
      "Foregut endoderm"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The otic placode contributes to formation of the:",
    "c": [
      "Lens",
      "Anterior pituitary",
      "Lower anal canal",
      "Internal ear"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The stomodeum represents the:",
    "c": [
      "Future mouth",
      "Future anus",
      "Future bladder",
      "Future spinal cord"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Ectoderm contributes to the lower part of the:",
    "c": [
      "Oesophagus",
      "Anal canal",
      "Trachea",
      "Urinary bladder"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Which is a neural crest derivative?",
    "c": [
      "Hepatocytes",
      "Intestinal epithelium",
      "Melanocytes",
      "Thyroid follicular epithelium"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The adrenal medulla is derived from:",
    "c": [
      "Endoderm",
      "Intermediate mesoderm",
      "Surface ectoderm",
      "Neural crest"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Sensory ganglia receive contributions from:",
    "c": [
      "Neural crest cells",
      "Endodermal cells",
      "Hepatic diverticulum",
      "Amnioblasts"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Which structure is derived from surface ectoderm?",
    "c": [
      "Liver parenchyma",
      "Lens of the eye",
      "Pancreatic acini",
      "Respiratory epithelium"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The otic placode is associated with development of the:",
    "c": [
      "Lens",
      "Thyroid",
      "Internal ear",
      "Pituitary"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Which pairing is correct?",
    "c": [
      "Endoderm—epidermis",
      "Neural crest—intestinal lining",
      "Ectoderm—liver parenchyma",
      "Endoderm—respiratory epithelium"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Which pairing is incorrect?",
    "c": [
      "Ectoderm—lens",
      "Endoderm—liver parenchyma",
      "Neural crest—melanocytes",
      "Endoderm—epidermis"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Thyroid follicular epithelium is derived mainly from:",
    "c": [
      "Endoderm",
      "Surface ectoderm",
      "Neural crest",
      "Somites"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Palatine tonsillar epithelium is associated with:",
    "c": [
      "Mesoderm",
      "Endoderm",
      "Neural crest",
      "Surface ectoderm"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The epithelium of the digestive tract is generally endodermal, with exceptions at the:",
    "c": [
      "Midgut only",
      "Liver and pancreas",
      "Oral and anal ends",
      "Oesophagus only"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Which is NOT an endoderm derivative?",
    "c": [
      "Pancreatic parenchyma",
      "Respiratory epithelium",
      "Thyroid follicular epithelium",
      "Lens of the eye"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "A defect in Rathke pouch development affects the:",
    "c": [
      "Anterior pituitary",
      "Adrenal medulla",
      "Cerebellum",
      "Liver"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Which pair is correctly matched?",
    "c": [
      "Otic placode—lens",
      "Lens placode—lens",
      "Rathke pouch—adrenal medulla",
      "Neural crest—pancreas"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The lining of the Eustachian tube is derived from:",
    "c": [
      "Neural crest",
      "Surface ectoderm",
      "Endoderm",
      "Paraxial mesoderm"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "The anterior oral cavity is associated with:",
    "c": [
      "Endoderm exclusively",
      "Intermediate mesoderm",
      "Neural crest exclusively",
      "Ectoderm of stomodeal region"
    ],
    "subject": "Germ Layer Derivatives"
  },
  {
    "q": "Endoderm forms many internal epithelial linings and:",
    "c": [
      "Parenchyma of several glands",
      "All skeletal muscles",
      "Epidermis and lens",
      "Only peripheral nerves"
    ],
    "subject": "Germ Layer Derivatives"
  }
];
