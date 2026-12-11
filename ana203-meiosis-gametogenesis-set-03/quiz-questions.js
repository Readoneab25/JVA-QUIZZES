const QUESTIONS = [
  {
    "q": "Which sequence correctly describes neurulation?",
    "c": [
      "Neural tube → neural plate → neural folds",
      "Neural plate → neural folds → neural tube",
      "Neural folds → neural crest → neural plate",
      "Neural crest → neural tube → neural plate"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "The neural plate develops from which germ layer?",
    "c": [
      "Endoderm",
      "Paraxial mesoderm",
      "Ectoderm",
      "Intermediate mesoderm"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "The neural groove is the:",
    "c": [
      "Depressed midline region between the neural folds",
      "Raised lateral margin of the neural plate",
      "Cavity inside the yolk sac",
      "Space between chorion and amnion"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "Neural folds are best described as:",
    "c": [
      "Flat areas of endoderm",
      "Raised margins of the neural plate",
      "Blood vessels in the chorion",
      "Mesodermal somites"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "The neural tube forms when:",
    "c": [
      "The primitive streak closes",
      "The notochord becomes the gut",
      "The neural crest becomes the spinal cord",
      "The two neural folds fuse"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "Neural tube closure normally begins:",
    "c": [
      "At the cranial neuropore and proceeds only caudally",
      "At multiple points, including the future cervical region, then proceeds cranially and caudally",
      "Only at the caudal end",
      "Only after the fetal period begins"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "The cranial neuropore normally closes at approximately:",
    "c": [
      "Day 18",
      "Day 21",
      "Day 25",
      "Day 35"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "The caudal neuropore normally closes at approximately:",
    "c": [
      "Day 27–28",
      "Day 20",
      "Day 23",
      "Day 40"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "The neural tube gives rise principally to the:",
    "c": [
      "Peripheral sensory ganglia only",
      "Adrenal cortex",
      "Melanocytes",
      "Brain and spinal cord"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "Which structure is derived from neural crest cells?",
    "c": [
      "Epidermis",
      "Melanocytes",
      "Liver parenchyma",
      "Intestinal epithelium"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "Which group contains neural crest derivatives?",
    "c": [
      "Sensory ganglia, autonomic ganglia and adrenal medulla",
      "Cerebral cortex, spinal cord and retina",
      "Liver, pancreas and thyroid follicles",
      "Somites, kidneys and gonads"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "Failure of cranial neuropore closure is classically associated with:",
    "c": [
      "Spina bifida",
      "Cleft palate",
      "Anencephaly",
      "Omphalocele"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "Failure of caudal neural tube closure is associated with:",
    "c": [
      "Anencephaly",
      "Spina bifida",
      "Hydrocephalus in every case",
      "Cervical sinus"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "At about days 22–23, the embryo is commonly:",
    "c": [
      "Completely straight with no somites",
      "Already in the fetal period",
      "Fully limb-differentiated",
      "Slightly curved, with visible somites"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "The cranial end of the neural tube enlarges to form:",
    "c": [
      "The developing brain vesicles",
      "The primitive gut",
      "The umbilical cord",
      "The cloacal membrane"
    ],
    "subject": "Brain development"
  },
  {
    "q": "The caudal portion of the neural tube develops into the:",
    "c": [
      "Cerebellum",
      "Diencephalon",
      "Spinal cord",
      "Pituitary gland"
    ],
    "subject": "Brain development"
  },
  {
    "q": "The three primary brain vesicles are:",
    "c": [
      "Telencephalon, metencephalon and myelencephalon",
      "Forebrain, midbrain and hindbrain",
      "Cerebrum, pons and medulla",
      "Thalamus, hypothalamus and cerebellum"
    ],
    "subject": "Brain development"
  },
  {
    "q": "The forebrain is also known as the:",
    "c": [
      "Prosencephalon",
      "Mesencephalon",
      "Rhombencephalon",
      "Myelencephalon"
    ],
    "subject": "Brain development"
  },
  {
    "q": "The midbrain is also known as the:",
    "c": [
      "Prosencephalon",
      "Rhombencephalon",
      "Telencephalon",
      "Mesencephalon"
    ],
    "subject": "Brain development"
  },
  {
    "q": "The hindbrain is also known as the:",
    "c": [
      "Diencephalon",
      "Mesencephalon",
      "Rhombencephalon",
      "Telencephalon"
    ],
    "subject": "Brain development"
  },
  {
    "q": "The forebrain gives rise to the:",
    "c": [
      "Pons and cerebellum",
      "Cerebral hemispheres and diencephalon",
      "Medulla and spinal cord",
      "Cervical sinus and otic pits"
    ],
    "subject": "Brain development"
  },
  {
    "q": "The diencephalon includes the:",
    "c": [
      "Thalamus and hypothalamus",
      "Pons and medulla",
      "Cerebellum and spinal cord",
      "Otic vesicle and lens"
    ],
    "subject": "Brain development"
  },
  {
    "q": "The midbrain contributes to the:",
    "c": [
      "Lower spinal cord",
      "Cerebral hemispheres",
      "Upper part of the brainstem",
      "Thyroid gland"
    ],
    "subject": "Brain development"
  },
  {
    "q": "The hindbrain gives rise to the:",
    "c": [
      "Cerebral hemispheres and thalamus",
      "Optic lens and retina only",
      "Pituitary and pineal glands",
      "Pons, cerebellum and medulla"
    ],
    "subject": "Brain development"
  },
  {
    "q": "Which hindbrain derivative is especially important for balance and coordination?",
    "c": [
      "Cerebellum",
      "Medulla",
      "Pons",
      "Thalamus"
    ],
    "subject": "Brain development"
  },
  {
    "q": "The pons and medulla are parts of the:",
    "c": [
      "Forebrain",
      "Lower brainstem",
      "Cerebral cortex",
      "Peripheral nervous system"
    ],
    "subject": "Brain development"
  },
  {
    "q": "The neural tube's cranial region develops into brain vesicles while its caudal region forms the:",
    "c": [
      "Liver",
      "Heart",
      "Spinal cord",
      "Placenta"
    ],
    "subject": "Brain development"
  },
  {
    "q": "A developmental defect involving the caudal neuropore most directly affects formation of the:",
    "c": [
      "Cerebral hemispheres",
      "Thalamus",
      "Cerebellum",
      "Caudal neural tube and spinal region"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "Which statement correctly distinguishes neural tube from neural crest?",
    "c": [
      "Neural tube forms CNS; neural crest contributes many PNS and other cell populations",
      "Neural tube forms the gut; neural crest forms placenta",
      "Both form only the epidermis",
      "Neural crest forms the neural tube lumen"
    ],
    "subject": "Neurulation"
  },
  {
    "q": "The neural folds are located:",
    "c": [
      "Within the endoderm",
      "At the raised edges of the neural plate",
      "Inside the amniotic cavity",
      "Along the primitive umbilical ring"
    ],
    "subject": "Neurulation"
  }
];
