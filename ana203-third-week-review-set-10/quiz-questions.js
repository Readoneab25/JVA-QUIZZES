const QUESTIONS = [
  {
    "q": "The inner endothelial tube of the developing heart becomes the:",
    "c": [
      "Epicardium",
      "Pericardium",
      "Endocardium",
      "Myocardium"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The second heart field contributes to the:",
    "c": [
      "Left ventricle only",
      "Sinus venarum only",
      "Coronary sinus only",
      "Right ventricle and outflow tract"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The visceral pericardium is also known as the:",
    "c": [
      "Epicardium",
      "Endocardium",
      "Myocardium",
      "Parietal pleura"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The early epicardial covering is described in the notes as arising from the:",
    "c": [
      "Primitive streak",
      "Sinus venosus region",
      "Neural tube",
      "Endoderm"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "Blood and endothelial cell lineages are associated with a common precursor called:",
    "c": [
      "Trophoblast",
      "Amnioblast",
      "Hemangiogenic epithelium",
      "Neuroepithelium"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "Hematopoiesis refers to:",
    "c": [
      "Formation of neural tube",
      "Formation of chorionic cavity",
      "Formation of gametes",
      "Formation of blood cells"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The notes place the beginning of hematopoiesis around:",
    "c": [
      "Week 5",
      "Day 5",
      "Week 20",
      "After birth only"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The first major embryonic hematopoietic site identified in the notes is the:",
    "c": [
      "Placental amnion",
      "Aorta / aorta-gonad-mesonephros region",
      "Adult spleen",
      "Thymus"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "Fetal and adult erythrocytes arise from:",
    "c": [
      "Oocytes",
      "Amnioblasts",
      "Hematopoietic progenitor cells",
      "Trophoblast cells"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The early heart tube is suspended from the dorsal wall of the pericardial cavity by the:",
    "c": [
      "Ventral mesocardium",
      "Notochord",
      "Primitive streak",
      "Dorsal mesocardium"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "Disappearance of the dorsal mesocardium creates the:",
    "c": [
      "Transverse pericardial sinus",
      "Coronary sinus",
      "Blastocoele",
      "Primitive groove"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The transverse pericardial sinus connects:",
    "c": [
      "The aorta and pulmonary trunk",
      "The right and left sides of the pericardial cavity",
      "The uterus and vagina",
      "The yolk sac and amnion"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The conus cordis contributes to the:",
    "c": [
      "Interatrial septum only",
      "Coronary sinus",
      "Outflow tracts of the ventricles",
      "Smooth posterior wall of right atrium"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "Vasculogenesis is the process of:",
    "c": [
      "Sprouting new vessels from existing vessels",
      "Breaking down red blood cells",
      "Forming cardiac valves",
      "Forming new blood vessels from precursor cells"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "Angiogenesis is the process of:",
    "c": [
      "Sprouting vessels from pre-existing vessels",
      "Forming vessels entirely from scratch",
      "Producing oocytes",
      "Forming the neural plate"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "Vasculogenesis contributes to formation of the:",
    "c": [
      "Neural crest and epidermis",
      "Dorsal aorta and cardinal veins",
      "Fimbriae and ovarian follicles",
      "Endometrium and myometrium"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "Vascular endothelial growth factor is abbreviated:",
    "c": [
      "hCG",
      "GnRH",
      "VEGF",
      "FSH"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "VEGF is important in:",
    "c": [
      "Meiosis II",
      "Endometrial shedding",
      "Zona pellucida hatching",
      "Vascular development"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The notes describe regression of the left vitelline and umbilical veins around:",
    "c": [
      "Week 5",
      "Day 5",
      "Week 15",
      "Month 9"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The left common cardinal vein also:",
    "c": [
      "Becomes the umbilical artery",
      "Regresses",
      "Becomes the right atrium",
      "Forms the aorta"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "By approximately week 10, important left-sided venous remnants include the:",
    "c": [
      "Ductus arteriosus and aorta",
      "Superior vena cava and azygos vein",
      "Coronary sinus and oblique vein of the left atrium",
      "Left umbilical and vitelline veins"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The myocardium is derived mainly from:",
    "c": [
      "Surface ectoderm",
      "Endoderm",
      "Trophoblast",
      "Splanchnic mesoderm"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The endocardium forms the:",
    "c": [
      "Inner lining of the heart",
      "Outer muscular wall",
      "Visceral pericardium",
      "Fibrous skeleton only"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The epicardium corresponds to the:",
    "c": [
      "Endocardial cushion",
      "Visceral layer of serous pericardium",
      "Inner endothelial lining",
      "Cardiac jelly"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "Which pairing is correct?",
    "c": [
      "VEGF—menstrual hormone",
      "Endocardium—outer heart muscle",
      "Vasculogenesis—new vessels from precursors",
      "Angiogenesis—new vessels from scratch only"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The heart tube is separated from the surrounding myocardium by:",
    "c": [
      "Zona pellucida",
      "Heuser's membrane",
      "Fibrin coagulum",
      "Cardiac jelly"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The embryonic blood vessels first develop in mesoderm associated with the umbilical vesicle, connecting stalk and:",
    "c": [
      "Chorion",
      "Myometrium",
      "Ovary",
      "Cervix"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The early cardiovascular system links the embryo with extraembryonic vessels to support:",
    "c": [
      "Formation of the primitive streak",
      "Exchange of oxygen and nutrients",
      "Production of ovarian follicles",
      "Menstrual blood loss"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "Which cell lineage gives rise to both blood cells and vascular endothelium?",
    "c": [
      "Neural crest only",
      "Amnioblast lineage",
      "Hemangiogenic lineage",
      "Trophoblastic lineage"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  },
  {
    "q": "The transverse pericardial sinus is produced by disappearance of the:",
    "c": [
      "Cardiac jelly",
      "Endocardium",
      "Myocardium",
      "Dorsal mesocardium"
    ],
    "subject": "Heart Tube, Blood Formation and Vascular Development"
  }
];
