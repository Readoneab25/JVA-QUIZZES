const QUESTIONS = [
  {
    "q": "Ovulation is best defined as the release of which cell from the ovary?",
    "c": [
      "Secondary oocyte",
      "Oogonium",
      "Ovum after meiosis II",
      "Primary oocyte"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "Which ovarian structure normally ruptures during ovulation?",
    "c": [
      "Primordial follicle",
      "Primary follicle",
      "Graafian follicle",
      "Corpus albicans"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "After follicular rupture, the secondary oocyte is initially released into the:",
    "c": [
      "Ovarian medulla",
      "Uterine cavity",
      "Peritoneal cavity",
      "Cervical canal"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "Which structures at the distal end of the uterine tube help capture the ovulated oocyte?",
    "c": [
      "Uterine caruncles",
      "Cervical folds",
      "Fimbriae",
      "Endometrial glands"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "The principal function of the fimbriae is to:",
    "c": [
      "Produce progesterone",
      "Guide the oocyte into the uterine tube",
      "Form the zona pellucida",
      "Complete meiosis II"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "At ovulation, the released cell is normally arrested in:",
    "c": [
      "Prophase I",
      "Metaphase I",
      "Anaphase II",
      "Metaphase II"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "Under normal circumstances, the secondary oocyte completes meiosis II after:",
    "c": [
      "Formation of the blastocyst",
      "Implantation",
      "Sperm entry",
      "Formation of the morula"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "The usual site of fertilization is the:",
    "c": [
      "Ampulla of uterine tube",
      "Uterine fundus",
      "Isthmus of uterus",
      "Cervix"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "The notes give an approximate post-ovulation period during which the oocyte can be fertilized as:",
    "c": [
      "3–4 days",
      "7–9 days",
      "10–14 days",
      "12–24 hours"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "If fertilization does not occur within its short viable period, the secondary oocyte:",
    "c": [
      "Becomes a corpus luteum",
      "Undergoes implantation",
      "Degenerates",
      "Forms a primary villus"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "Fertilization produces male and female pronuclei within:",
    "c": [
      "The endometrium",
      "Two separate cells",
      "One cell",
      "The trophoblast only"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "Cleavage refers to:",
    "c": [
      "Meiosis of the secondary oocyte",
      "Formation of the placenta",
      "Growth of the embryo without cell division",
      "Repeated mitotic divisions of the zygote"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "During cleavage, the overall size of the conceptus:",
    "c": [
      "Remains approximately the same while blastomeres become smaller",
      "Doubles with every division",
      "Decreases because cells are lost",
      "Increases rapidly"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "The first mitotic division is approximately:",
    "c": [
      "6 hours after fertilization",
      "12 hours after fertilization",
      "30 hours after fertilization",
      "5 days after fertilization"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "The two cells produced by the first cleavage are called:",
    "c": [
      "Decidual cells",
      "Trophoblasts",
      "Blastomeres",
      "Amnioblasts"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "According to the supplied timeline, the embryo is approximately at the 8-cell stage by:",
    "c": [
      "3 days",
      "7 days",
      "12 hours",
      "30 hours"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "Compaction is associated with which cleavage stage?",
    "c": [
      "Third cleavage",
      "Formation of the primitive streak",
      "Formation of the notochord",
      "First cleavage"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "Compaction involves blastomeres:",
    "c": [
      "Separating into two embryos",
      "Becoming tightly apposed to one another",
      "Forming maternal blood sinusoids",
      "Losing their nuclei"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "The morula is described in the notes as a:",
    "c": [
      "Hollow neural tube",
      "Fluid-filled cavity",
      "Solid mulberry-like ball of cells",
      "Flat bilaminar disc"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "The notes give the morula cell number as approximately:",
    "c": [
      "12–16 cells",
      "100–200 cells",
      "2–4 cells",
      "8 cells"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "The morula normally enters the uterine cavity at about:",
    "c": [
      "Day 2",
      "Day 3–4",
      "Day 10–11",
      "Day 1"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "The morula is called a morula primarily because it resembles a:",
    "c": [
      "Grape",
      "Mulberry",
      "Pear",
      "Hollow sphere"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "Which sequence correctly represents early development after fertilization?",
    "c": [
      "Cleavage → ovulation → morula → zygote",
      "Blastocyst → zygote → morula → cleavage",
      "Zygote → cleavage → morula → blastocyst",
      "Morula → zygote → blastocyst → cleavage"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "Which event occurs while the early conceptus is being transported toward the uterus?",
    "c": [
      "Neurulation",
      "Organogenesis",
      "Cleavage",
      "Gastrulation"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "The uterine tube transports the conceptus toward the uterus mainly through ciliary activity and:",
    "c": [
      "Tubal muscular contractions",
      "Cortical granule release",
      "Endometrial shedding",
      "Follicular atresia"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "A fertilized conceptus that divides into blastomeres without increasing its total size is undergoing:",
    "c": [
      "Implantation",
      "Cleavage",
      "Gastrulation",
      "Luteinization"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "Which statement distinguishes the secondary oocyte at ovulation from a mature ovum?",
    "c": [
      "It has already implanted",
      "It has completed meiosis II",
      "It is arrested in metaphase II",
      "It is diploid with 46 chromosomes"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "Which structure catches the oocyte after it is released into the peritoneal cavity?",
    "c": [
      "Cytotrophoblast",
      "Primitive node",
      "Fimbriae",
      "Myometrium"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "The first cleavage division produces:",
    "c": [
      "A 4-cell embryo",
      "A morula",
      "A blastocyst",
      "A 2-cell embryo"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  },
  {
    "q": "Which is the correct progression of the early conceptus?",
    "c": [
      "2-cell → 8-cell → morula → blastocyst",
      "8-cell → 2-cell → blastocyst → morula",
      "Morula → 2-cell → 8-cell → blastocyst",
      "Blastocyst → morula → 8-cell → 2-cell"
    ],
    "subject": "Ovulation, Fertilization and Cleavage"
  }
];
