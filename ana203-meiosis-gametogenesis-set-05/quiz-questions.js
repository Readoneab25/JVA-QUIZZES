const QUESTIONS = [
  {
    "q": "Embryonic folding transforms the:",
    "c": [
      "Cylindrical embryo into flat disc",
      "Trilaminar disc into a more cylindrical embryo",
      "Fetus into blastocyst",
      "Neural tube into notochord"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "Embryonic folding begins approximately:",
    "c": [
      "End of third week",
      "End of eighth week",
      "Ninth week",
      "At birth"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "Folding is generally completed by the:",
    "c": [
      "End of second week",
      "Middle of third week",
      "End of fourth week",
      "End of ninth week"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "A major driver of cranio-caudal folding is rapid growth of the:",
    "c": [
      "Yolk sac",
      "Placenta",
      "Amnion",
      "Neural tube and somites"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "Expansion of which cavity contributes to folding?",
    "c": [
      "Amniotic cavity",
      "Chorionic cavity only",
      "Intervillous space",
      "Pericardial cavity only"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The major directions of folding are:",
    "c": [
      "Dorsal and ventral only",
      "Head, tail and lateral",
      "Left and right rotation only",
      "Cranial rotation only"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "During lateral folding, endoderm is incorporated to form the:",
    "c": [
      "Neural tube",
      "Amniotic membrane",
      "Gut tube",
      "Chorionic plate"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "After folding, ectoderm primarily:",
    "c": [
      "Lines the gut",
      "Forms yolk sac",
      "Becomes fetal blood",
      "Covers external surface"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "As folding proceeds, the connection with yolk sac:",
    "c": [
      "Narrows",
      "Widens indefinitely",
      "Becomes neural tube",
      "Becomes heart"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The primitive umbilical ring is associated with:",
    "c": [
      "Only neural tube",
      "Connecting stalk, allantois and vitelline duct",
      "Only liver bud",
      "Forebrain and hindbrain"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The vitelline duct connects the developing midgut to the:",
    "c": [
      "Amniotic cavity",
      "Chorionic cavity",
      "Yolk sac",
      "Pericardial cavity"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The stomodeum represents the:",
    "c": [
      "Future anus",
      "Future bladder",
      "Future spinal canal",
      "Future mouth"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The foregut gives rise to:",
    "c": [
      "Pharynx, oesophagus, stomach and proximal duodenum",
      "Distal ileum and ascending colon only",
      "Rectum only",
      "Urinary bladder alone"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The liver and pancreas develop as derivatives associated with the:",
    "c": [
      "Hindgut",
      "Foregut",
      "Neural tube",
      "Cloacal membrane"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The midgut contributes to the:",
    "c": [
      "Pharynx and oesophagus",
      "Rectum only",
      "Small intestine, caecum, appendix and ascending colon",
      "Lower anal canal only"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The hindgut contributes to the:",
    "c": [
      "Stomach and liver",
      "Proximal duodenum",
      "Cerebral hemispheres",
      "Distal large intestine including rectum"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The cloacal membrane is located at the caudal end of the:",
    "c": [
      "Hindgut region",
      "Forebrain",
      "Neural plate",
      "Chorionic villus"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The allantois is connected to the developing:",
    "c": [
      "Cerebral vesicle",
      "Cloacal region and later urachal pathway",
      "Otic placode",
      "Lens placode"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The intraembryonic remnant of allantois is associated with the:",
    "c": [
      "Appendix",
      "Lesser omentum",
      "Urachus",
      "Cerebellum"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The urinary bladder epithelium is largely derived from the:",
    "c": [
      "Neural tube",
      "Allantois alone",
      "Forebrain",
      "Urogenital sinus"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The dorsal mesentery suspends much of the gut from the:",
    "c": [
      "Posterior body wall",
      "Anterior skull",
      "Neural tube",
      "Chorionic plate"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The ventral mesentery persists mainly in the region of the:",
    "c": [
      "Hindgut",
      "Foregut",
      "Spinal cord",
      "Midgut"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The ventral mesentery contributes to the:",
    "c": [
      "Greater omentum and mesocolon",
      "Neural tube and notochord",
      "Lesser omentum and falciform ligament",
      "Umbilical arteries"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The septum transversum contributes to the:",
    "c": [
      "Cerebellum",
      "Lens",
      "Appendix",
      "Central tendon of diaphragm"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The septum transversum also contributes to the:",
    "c": [
      "Connective tissue framework of liver",
      "Neural tube lumen",
      "Epidermis",
      "Otic vesicle"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "Head folding repositions the developing heart to a more:",
    "c": [
      "Dorsal cranial location",
      "Ventral position beneath the foregut region",
      "Caudal neural location",
      "Intra-yolk sac position"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "Following folding, the amniotic cavity:",
    "c": [
      "Disappears",
      "Becomes gut lumen",
      "Encloses embryo more extensively",
      "Becomes intervillous space"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "A correct outcome of folding is that the embryo:",
    "c": [
      "Remains a flat disc",
      "Yolk sac becomes entire placenta",
      "Neural tube becomes gut",
      "Acquires a more cylindrical body form"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "The primitive umbilical ring is associated with:",
    "c": [
      "Early connection between embryo and extraembryonic structures",
      "Cerebral hemispheres",
      "Lens formation",
      "Branchial arches"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  },
  {
    "q": "Omphalocele and gastroschisis are:",
    "c": [
      "Interchangeable normal stages",
      "Distinct congenital abdominal wall defects",
      "Neural crest disorders",
      "Types of chorionic villi"
    ],
    "subject": "Embryonic Folding and Gut Formation"
  }
];
