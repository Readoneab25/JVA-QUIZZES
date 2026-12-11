const QUESTIONS = [
  {
    "q": "The adrenal cortex is derived from:",
    "c": [
      "Ectoderm",
      "Endoderm",
      "Trophoblast",
      "Mesoderm"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The adrenal medulla is derived from:",
    "c": [
      "Neural crest ectoderm",
      "Endoderm",
      "Intermediate mesoderm",
      "Hypoblast"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The spleen is derived primarily from:",
    "c": [
      "Trophoblast",
      "Mesoderm",
      "Ectoderm",
      "Endoderm"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The right horn of the sinus venosus contributes to the:",
    "c": [
      "Left ventricle",
      "Aortic valve",
      "Smooth posterior wall of the right atrium",
      "Pectinate muscles"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The smooth posterior part of the right atrium is called the:",
    "c": [
      "Conus cordis",
      "Crista terminalis",
      "Trabecula septomarginalis",
      "Sinus venarum"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The rough anterior part of the right atrium contains:",
    "c": [
      "Pectinate muscles",
      "Sinus venarum",
      "Aortic sinuses",
      "Pulmonary veins"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The ridge separating the smooth and rough parts of the right atrium is the:",
    "c": [
      "Terminal sulcus of the embryo",
      "Crista terminalis",
      "Septum primum",
      "Conus ridge"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The right atrioventricular canal is associated with the:",
    "c": [
      "Aortic valve",
      "Pulmonary valve",
      "Tricuspid valve",
      "Mitral valve"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The left atrioventricular canal is associated with the:",
    "c": [
      "Tricuspid valve",
      "Pulmonary valve",
      "Aortic valve",
      "Mitral valve"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The conus ridges contribute to formation of the:",
    "c": [
      "Aorticopulmonary septum",
      "Interatrial septum only",
      "Crista terminalis",
      "Sinus venarum"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The aorticopulmonary septum separates the:",
    "c": [
      "Superior and inferior vena cava",
      "Aorta and pulmonary trunk",
      "Right and left atria",
      "Right and left ventricles"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The bulbus cordis contributes to ventricular:",
    "c": [
      "Coronary sinus only",
      "Pulmonary veins",
      "Trabeculated regions and outflow tract components",
      "Smooth posterior wall of right atrium only"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The splanchnic mesoderm is the:",
    "c": [
      "Somatic layer adjacent to ectoderm",
      "Outer trophoblast layer",
      "Inner endometrial layer",
      "Visceral layer of lateral plate mesoderm adjacent to endoderm"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The heart develops mainly from mesenchymal cells in the:",
    "c": [
      "Cardiogenic area",
      "Primitive yolk sac cavity",
      "Cloacal membrane",
      "Caudal primitive streak only"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The cardiogenic area is initially located:",
    "c": [
      "Within the amniotic cavity",
      "Cranial to the embryonic disc",
      "Caudal to the connecting stalk",
      "Inside the chorionic cavity"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The paired endocardial heart tubes form during approximately the:",
    "c": [
      "Eighth week only",
      "Second trimester",
      "Third week",
      "First day"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The paired endocardial tubes ultimately:",
    "c": [
      "Become the two kidneys",
      "Form the neural tube",
      "Remain separate as adult hearts",
      "Fuse to form a primordial heart tube"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The first heart field develops from mesodermal cells migrating from the:",
    "c": [
      "Primitive streak",
      "Trophoblast",
      "Hypoblast only",
      "Amnion"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The primary/first heart field contributes importantly to the:",
    "c": [
      "Liver",
      "Left ventricle and atria",
      "Right ventricle and outflow tract only",
      "Adrenal medulla"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The second heart field is associated with progenitor cells in the:",
    "c": [
      "Endoderm of yolk sac only",
      "Maternal endometrium",
      "Pharyngeal mesoderm",
      "Surface ectoderm of limb buds"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The second heart field contributes importantly to the:",
    "c": [
      "Left ventricle only",
      "Sinus venarum only",
      "Coronary sinus only",
      "Right ventricle and outflow tract"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The second heart field also contributes cells to parts of the:",
    "c": [
      "Atria",
      "Kidneys",
      "Neural tube",
      "Placental villi"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The primordial myocardium develops from:",
    "c": [
      "Syncytiotrophoblast",
      "Splanchnic mesoderm surrounding the pericardial cavity",
      "Surface ectoderm",
      "Endoderm of the yolk sac"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The gelatinous extracellular matrix between the early heart tube and myocardium is:",
    "c": [
      "Zona pellucida",
      "Decidual matrix",
      "Cardiac jelly",
      "Heuser's membrane"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "At this early stage, the inner heart tube is principally:",
    "c": [
      "Cartilaginous",
      "Neural",
      "Epithelial endoderm",
      "Endothelial"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The early heart tube connects with vessels associated with the connecting stalk, chorion and:",
    "c": [
      "Umbilical vesicle",
      "Ovary",
      "Cervix",
      "Myometrium"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The early cardiovascular system develops rapidly because the embryo needs:",
    "c": [
      "Menstrual shedding",
      "Transport of oxygen and nutrients",
      "A mature respiratory system",
      "A fully formed kidney"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "At the end of week 2, embryonic nutrition is described mainly as:",
    "c": [
      "Pulmonary respiration",
      "Direct feeding by fetal swallowing",
      "Diffusion from maternal blood",
      "A mature fetal circulation"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "The earliest blood vessel development begins in:",
    "c": [
      "Adult bone marrow",
      "Mature liver lobules",
      "The endometrium only",
      "Extraembryonic tissues"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  },
  {
    "q": "During week 3, the primordial uteroplacental circulation is:",
    "c": [
      "Developing",
      "Already replaced by adult circulation",
      "Absent until birth",
      "Independent of trophoblast"
    ],
    "subject": "Early Cardiovascular Development and Heart Fields"
  }
];
