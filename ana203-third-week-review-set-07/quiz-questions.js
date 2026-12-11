const QUESTIONS = [
  {
    "q": "After week 4, the primitive streak normally:",
    "c": [
      "Becomes the neural tube",
      "Regresses and degenerates in the sacrococcygeal region",
      "Becomes the notochord permanently",
      "Forms the placenta"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "Persistence of pluripotent remnants of the primitive streak can lead to:",
    "c": [
      "Ectopic pregnancy",
      "Corpus albicans",
      "Sacrococcygeal teratoma",
      "Holoprosencephaly in every case"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "A teratoma is a tumour that may contain:",
    "c": [
      "Only one type of mature blood cell",
      "Only trophoblast",
      "Only endometrial glands",
      "Multiple tissue types derived from different germ layers"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "Sacrococcygeal teratoma is associated with persistence of:",
    "c": [
      "Pluripotent primitive-streak cells",
      "Fimbriae",
      "Zona pellucida",
      "Corpus luteum"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "Sirenomelia is also known as:",
    "c": [
      "Lacunar syndrome",
      "Mermaid syndrome",
      "Conjoined twin syndrome",
      "Down syndrome"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "Sirenomelia is associated with deficient mesoderm in the:",
    "c": [
      "Trophoblast",
      "Amniotic cavity",
      "Caudal region of the embryo",
      "Cranial neural plate only"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "A characteristic developmental feature of sirenomelia is:",
    "c": [
      "Failure of the forebrain to divide",
      "Absence of the upper limbs only",
      "Persistence of the zona pellucida",
      "Abnormal fusion or failure of separation of lower limbs"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "Caudal dysgenesis may affect development of the lower spine and:",
    "c": [
      "Kidneys and lower gut",
      "Pituitary and enamel",
      "Heart valves only",
      "Upper respiratory epithelium"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "Holoprosencephaly involves failure of the:",
    "c": [
      "Corpus luteum to regress",
      "Forebrain to divide appropriately into two hemispheres",
      "Primitive streak to form",
      "Yolk sac to develop"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The term prosencephalon refers to the:",
    "c": [
      "Hindbrain",
      "Spinal cord",
      "Forebrain",
      "Midbrain"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "Holoprosencephaly is associated with an abnormality of the:",
    "c": [
      "Caudal limb bud only",
      "Uterine wall",
      "Placental intervillous space",
      "Anterior midline"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "A severe feature of holoprosencephaly may be:",
    "c": [
      "A single cerebral ventricular cavity",
      "A duplicated uterus",
      "A persistent corpus luteum",
      "A second yolk sac"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "Which environmental exposure is identified in the notes as a possible cause of holoprosencephaly?",
    "c": [
      "Ciliary movement in the tube",
      "Alcohol exposure early in pregnancy",
      "Maternal iron intake",
      "Normal progesterone secretion"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "Prenotochordal cells enter the embryo through the:",
    "c": [
      "Fimbriae",
      "Amniotic cavity",
      "Primitive pit",
      "Cloacal membrane"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "Prenotochordal cells migrate in which direction?",
    "c": [
      "Caudally toward the connecting stalk only",
      "Laterally into the trophoblast",
      "Into the maternal blood",
      "Cephalad toward the prechordal plate"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The early notochordal process develops a lumen called the:",
    "c": [
      "Notochordal canal",
      "Blastocoele",
      "Neuroenteric sac",
      "Lacunar space"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The notochordal process extends in the midline from the prechordal plate toward the:",
    "c": [
      "Fimbriae",
      "Primitive streak",
      "Cervix",
      "Ovary"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The floor of the notochordal process temporarily fuses with the:",
    "c": [
      "Syncytiotrophoblast",
      "Amnion",
      "Embryonic endoderm",
      "Surface ectoderm"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "Degeneration of fused portions of the notochordal process floor allows communication with the:",
    "c": [
      "Amniotic cavity",
      "Peritoneal cavity",
      "Uterine cavity",
      "Yolk sac"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The flattened remnant formed after the floor opens is the:",
    "c": [
      "Notochordal plate",
      "Neural crest",
      "Chorionic plate",
      "Prechordal membrane"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The primitive pit may persist temporarily as the:",
    "c": [
      "Central canal of adult spinal cord",
      "Neuroenteric canal",
      "Urachus",
      "Blastocoele"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The neuroenteric canal temporarily connects the:",
    "c": [
      "Right and left atria",
      "Ovary and uterine cavity",
      "Amniotic/neural side and yolk-sac/enteric side",
      "Maternal blood and fetal blood directly"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The definitive notochord forms when the notochordal plate:",
    "c": [
      "Becomes the syncytiotrophoblast",
      "Turns into the amnion",
      "Degenerates completely without remnants",
      "Infolds and detaches from the endoderm"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The definitive notochord is a:",
    "c": [
      "Solid midline cellular rod",
      "Fluid-filled cavity",
      "Layer of trophoblast",
      "Maternal blood sinus"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The notochord is important in establishing the embryo's:",
    "c": [
      "Placental maternal blood pressure",
      "Primordial longitudinal axis",
      "Menstrual cycle length",
      "Ovarian reserve"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The notochord provides early:",
    "c": [
      "Ciliary motion in the tube",
      "The maternal endometrial lining",
      "Rigidity and an organizing axis for axial development",
      "Hormonal support for menstruation"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The notochord is closely associated with development of the:",
    "c": [
      "Epidermis",
      "Liver epithelium",
      "Ovarian follicles",
      "Axial skeleton"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The annulus fibrosus of an intervertebral disc is derived mainly from:",
    "c": [
      "Sclerotome",
      "Notochord",
      "Endoderm",
      "Trophoblast"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The nucleus pulposus is a remnant of the:",
    "c": [
      "Amnion",
      "Notochord",
      "Primitive streak",
      "Hypoblast"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  },
  {
    "q": "The notochord induces overlying ectoderm to thicken and form the:",
    "c": [
      "Chorionic villus",
      "Decidua",
      "Neural plate",
      "Primitive yolk sac"
    ],
    "subject": "Primitive Streak, Notochord and Clinical Correlations"
  }
];
