const QUESTIONS = [
  {
    "q": "The skin has a dual embryological origin. The epidermis and its appendages arise from:",
    "c": [
      "Mesoderm",
      "Surface ectoderm",
      "Neural crest",
      "Endoderm"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "The underlying dermis and hypodermis develop primarily from:",
    "c": [
      "Surface ectoderm",
      "Endoderm",
      "Mesoderm and cranial neural crest",
      "Neural tube"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "During weeks 4–5, the single-layered cuboidal surface ectoderm divides horizontally to form:",
    "c": [
      "A basal germinative layer and a superficial periderm",
      "Two dermal layers",
      "A hair follicle and sebaceous gland",
      "A nail plate and nail fold"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "The superficial protective layer formed during weeks 4–5 is called the:",
    "c": [
      "Stratum granulosum",
      "Stratum corneum",
      "Stratum basale",
      "Periderm (epitrichium)"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "The periderm consists of flattened cells that are initially:",
    "c": [
      "Heavily keratinized",
      "Non-keratinized",
      "Pigmented",
      "Anucleate"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "One stated function of the periderm is regulation of:",
    "c": [
      "Melanin synthesis",
      "Hair growth",
      "Water and electrolyte exchange with amniotic fluid",
      "Collagen production"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "The intermediate epidermal layer appears at approximately:",
    "c": [
      "Week 11",
      "Week 4",
      "Week 21",
      "Week 32"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "The intermediate layer forms through proliferation of the:",
    "c": [
      "Stratum corneum",
      "Periderm",
      "Stratum granulosum",
      "Stratum basale (germinativum)"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "The intermediate layer is located between the:",
    "c": [
      "Dermis and hypodermis",
      "Basal layer and periderm",
      "Stratum lucidum and corneum",
      "Papillary and reticular dermis"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Definitive epidermal stratification is described as occurring during:",
    "c": [
      "Weeks 4–5",
      "Weeks 8–12",
      "Weeks 16–20",
      "Weeks 32–36"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Keratinization progresses during definitive stratification from:",
    "c": [
      "Deep to superficial",
      "Superficial to deep",
      "Lateral to medial",
      "Distal to proximal"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Which epidermal layer contains the stem cells?",
    "c": [
      "Stratum corneum",
      "Stratum lucidum",
      "Stratum granulosum",
      "Stratum basale"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "The stratum spinosum is characterized by:",
    "c": [
      "Keratohyalin granules",
      "Prickle cells with desmosomes",
      "Anucleate squames",
      "Melanosomes only"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Keratohyalin granules are characteristic of the:",
    "c": [
      "Stratum basale",
      "Stratum spinosum",
      "Stratum granulosum",
      "Stratum lucidum"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "The stratum lucidum is especially associated with:",
    "c": [
      "Thick glabrous skin of palms and soles",
      "Thin skin of the eyelids",
      "Hair follicles",
      "The hypodermis"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "The outermost epidermal layer consists of anucleate squames and is the:",
    "c": [
      "Stratum basale",
      "Stratum spinosum",
      "Stratum granulosum",
      "Stratum corneum"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Completion of cornification of the stratum corneum is associated in the notes with approximately:",
    "c": [
      "Week 11",
      "Week 21",
      "Week 4",
      "Week 32"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "After cornification, periderm cells undergo:",
    "c": [
      "Mitosis",
      "Melanin synthesis",
      "Apoptosis and shedding",
      "Collagen deposition"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "The shed periderm cells mix with fetal sebum and shed lanugo hairs to form:",
    "c": [
      "Vernix caseosa",
      "Dermal papillae",
      "Melanosomes",
      "Keratohyalin"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Vernix caseosa is described as a:",
    "c": [
      "Dry, dark pigment",
      "Hard keratin plate",
      "Clear watery fluid",
      "Whitish greasy paste"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "A major function of vernix caseosa is to:",
    "c": [
      "Induce hair follicles",
      "Waterproof and protect fetal skin from amniotic-fluid maceration",
      "Form dermal collagen",
      "Create epidermal ridges"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Epidermal ridges develop through downward proliferation of the:",
    "c": [
      "Periderm",
      "Reticular dermis",
      "Stratum basale",
      "Hypodermis"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "The epidermal ridge process is associated with dermatoglyphics during:",
    "c": [
      "Weeks 10–17",
      "Weeks 4–5",
      "Weeks 21–28",
      "Weeks 32–36"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Dermatoglyphics include patterns on the:",
    "c": [
      "Scalp and back only",
      "Chest and abdomen only",
      "Nails and hair shafts",
      "Fingers, palms and soles"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "The epidermal ridges interlock with:",
    "c": [
      "Hair papillae",
      "Dermal papillae",
      "Mammary pits",
      "Nail folds"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Fingerprint, palm and sole patterns are permanently established by approximately:",
    "c": [
      "Week 11",
      "Week 12",
      "Weeks 17–19",
      "Week 32"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Melanocytes are derived from:",
    "c": [
      "Neural crest cells",
      "Surface ectoderm stem cells",
      "Bone marrow monocytes",
      "Paraxial mesoderm"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Melanocytes migrate into the stratum basale during approximately:",
    "c": [
      "Weeks 4–6",
      "Weeks 16–20",
      "Weeks 21–28",
      "Weeks 8–12"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Melanocytes synthesize melanin within:",
    "c": [
      "Keratohyalin granules",
      "Melanosomes",
      "Desmosomes",
      "Lysosomes"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  },
  {
    "q": "Which specialized epidermal cell is derived from epidermal stem cells and functions as a slow-adapting mechanoreceptor for light touch?",
    "c": [
      "Langerhans cell",
      "Melanocyte",
      "Merkel cell",
      "Fibroblast"
    ],
    "subject": "Epidermis and Specialized Epidermal Cells"
  }
];
