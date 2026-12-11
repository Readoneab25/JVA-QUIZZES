const QUESTIONS = [
  {
    "q": "Congenital ichthyosis is associated with:",
    "c": [
      "Excessive keratinization and defective shedding of stratum corneum/periderm",
      "Failure of neural tube closure",
      "Absent dermal papillae only",
      "Excessive melanin synthesis"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "The newborn skin in severe congenital ichthyosis may be covered by:",
    "c": [
      "Normal lanugo only",
      "Taut, fissured skin plates",
      "Vernix alone",
      "Soft dermal papillae"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Ectropion refers to:",
    "c": [
      "Everted lips",
      "Absent eyelids",
      "Everted eyelids",
      "White forelock"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Eclabium refers to:",
    "c": [
      "Everted eyelids",
      "Patchy depigmentation",
      "Inverted nipple",
      "Everted lips"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Waardenburg syndrome is associated with defective migration or survival of:",
    "c": [
      "Neural crest melanocytes",
      "Epidermal Merkel cells",
      "Bone marrow Langerhans cells",
      "Dermal fibroblasts"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "A feature listed for Waardenburg syndrome is:",
    "c": [
      "Generalized absence of sweat glands",
      "White forelock",
      "Supernumerary nipples",
      "Fissured skin plates"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Which ocular finding is associated with Waardenburg syndrome in the notes?",
    "c": [
      "Ectropion",
      "Anophthalmia",
      "Heterochromia iridis",
      "Microphthalmia"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Waardenburg syndrome may also involve:",
    "c": [
      "Anhidrosis only",
      "Hypodontia only",
      "Aplasia cutis",
      "Congenital sensorineural deafness"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Oculocutaneous albinism is described as having:",
    "c": [
      "Normal melanocyte numbers/migration but defective melanin synthesis",
      "Absent neural crest melanocytes",
      "Arrested melanocytes in the dermis",
      "Excessive keratinization"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "The notes associate albinism with deficiency of:",
    "c": [
      "Collagenase",
      "Tyrosinase",
      "Elastase",
      "Keratinase"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "The key distinction between Waardenburg syndrome and albinism in the notes is that:",
    "c": [
      "Both result from absent sweat glands",
      "Both result from defective nail matrix",
      "Waardenburg involves melanocyte migration/survival; albinism involves melanin synthesis",
      "Waardenburg is due to excess melanin"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Congenital dermal melanocytosis is also called:",
    "c": [
      "Harlequin ichthyosis",
      "Ectodermal dysplasia",
      "Aplasia cutis",
      "Mongolian spot"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Congenital dermal melanocytosis typically appears as a:",
    "c": [
      "Bluish-gray lumbosacral macule",
      "White forelock",
      "Taut fissured skin plate",
      "Supernumerary nipple"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "The cause of congenital dermal melanocytosis in the notes is:",
    "c": [
      "Excess melanin synthesis in epidermis",
      "Neural crest melanocytes arrested in the dermis during migration",
      "Failure of periderm apoptosis",
      "Failure of mammary ridge regression"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Ectodermal dysplasia results from defective:",
    "c": [
      "Dermal collagen formation",
      "Neural crest migration",
      "Surface ectoderm appendage induction",
      "Pleural cavity formation"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "The classic triad of ectodermal dysplasia includes:",
    "c": [
      "Ectropion, eclabium and deafness",
      "Polymastia, polythelia and inverted nipple",
      "Ichthyosis, albinism and dermal melanocytosis",
      "Hypotrichosis, hypodontia/anodontia and anhidrosis"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Hypotrichosis means:",
    "c": [
      "Sparse hair",
      "Absent sweat glands",
      "Missing teeth",
      "Bluish-gray macule"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Hypodontia or anodontia refers to:",
    "c": [
      "Excessive hair",
      "Missing teeth",
      "Absent sweat glands",
      "Everted lips"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Anhidrosis in ectodermal dysplasia can cause:",
    "c": [
      "Deafness",
      "Patchy depigmentation",
      "Heat intolerance",
      "Dermal melanocytosis"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Polymastia and polythelia are associated with:",
    "c": [
      "Excessive cornification",
      "Failure of neural crest migration",
      "Abnormal hair bulb formation",
      "Incomplete regression of the mammary ridge"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Polymastia refers to:",
    "c": [
      "Supernumerary breasts",
      "Supernumerary nipples only",
      "Inverted nipple",
      "Absent mammary gland"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Polythelia refers to:",
    "c": [
      "Supernumerary breasts",
      "Supernumerary nipples",
      "Absent nipples",
      "Abnormal nail plate"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Supernumerary breasts or nipples may occur along the embryonic:",
    "c": [
      "Neural crest pathway",
      "Dermal ridge",
      "Milk line",
      "Hair line"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "An inverted nipple may result from failure of the:",
    "c": [
      "Nail fold to regress",
      "Hair bulb to invaginate",
      "Periderm to shed",
      "Mammary pit to elevate after birth"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Aplasia cutis congenita is characterized by:",
    "c": [
      "Focal congenital absence of skin",
      "Excessive skin keratinization",
      "Absent melanocytes throughout the body",
      "Extra mammary glands"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Aplasia cutis congenita most commonly affects the:",
    "c": [
      "Lumbosacral region",
      "Midline vertex of the scalp",
      "Axilla",
      "Fingertips"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "A newborn has a white forelock, heterochromia and congenital sensorineural deafness. Which anomaly best matches the notes?",
    "c": [
      "Albinism",
      "Ectodermal dysplasia",
      "Waardenburg syndrome",
      "Congenital dermal melanocytosis"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "A newborn has sparse hair, missing/conical teeth and absent sweat glands. Which anomaly best matches the notes?",
    "c": [
      "Waardenburg syndrome",
      "Congenital ichthyosis",
      "Aplasia cutis congenita",
      "Ectodermal dysplasia"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "A bluish-gray macule over the lumbosacral area is associated with melanocytes that:",
    "c": [
      "Remain arrested in the dermis during migration",
      "Fail to synthesize keratin",
      "Originate from bone marrow",
      "Form the mammary ridge"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  },
  {
    "q": "Which pairing is correct according to the notes?",
    "c": [
      "Albinism — absent melanocyte migration",
      "Aplasia cutis — focal congenital absence of skin",
      "Polythelia — failure of mammary pit elevation",
      "Ichthyosis — arrested dermal melanocytes"
    ],
    "subject": "Cutaneous Anomalies and Clinical Correlates"
  }
];
