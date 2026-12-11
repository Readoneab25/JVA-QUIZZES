const QUESTIONS = [
  {
    "q": "The chorion is composed of trophoblast plus:",
    "c": [
      "Somatic extraembryonic mesoderm",
      "Yolk sac endoderm only",
      "Neural crest",
      "Paraxial mesoderm"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "The trophoblastic layers of chorion are:",
    "c": [
      "Epiblast and hypoblast",
      "Syncytiotrophoblast and cytotrophoblast",
      "Amnion and yolk sac",
      "Decidua basalis and capsularis"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Somatic extraembryonic mesoderm contributes to the:",
    "c": [
      "Neural tube",
      "Gut epithelium",
      "Chorionic wall",
      "Lens"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "A primary chorionic villus contains:",
    "c": [
      "Fetal vessels and mesoderm",
      "Only maternal blood",
      "Trophoblast and mesodermal core",
      "Cytotrophoblast covered by syncytiotrophoblast"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "A secondary villus is distinguished by:",
    "c": [
      "Mesoderm in its core",
      "Mature fetal capillaries",
      "Maternal cotyledons",
      "Decidua parietalis"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "A tertiary villus contains:",
    "c": [
      "Only syncytiotrophoblast",
      "Fetal blood vessels in mesodermal core",
      "Only maternal blood spaces",
      "No mesoderm"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Which sequence correctly describes villus maturation?",
    "c": [
      "Tertiary→primary→secondary",
      "Secondary→tertiary→primary",
      "Primary→secondary→tertiary",
      "Primary→tertiary→secondary"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Primary villi appear at approximately:",
    "c": [
      "Day 7",
      "Day 10",
      "Day 21",
      "Day 13–14"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Secondary villi are evident at approximately:",
    "c": [
      "Day 16",
      "Day 5",
      "Day 28",
      "Week 8"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Tertiary villi develop at approximately:",
    "c": [
      "Day 10",
      "Day 20–21",
      "Day 35",
      "Week 9"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "The key new feature in a tertiary villus is:",
    "c": [
      "Decidual cap",
      "Maternal cotyledon",
      "Fetal blood vessels",
      "Neural crest"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Chorion frondosum is the:",
    "c": [
      "Smooth region",
      "Maternal endometrium",
      "Amniotic membrane",
      "Villi-rich region contributing to fetal placenta"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Chorion laeve is the:",
    "c": [
      "Smooth chorion where villi largely regress",
      "Villi-rich placental region",
      "Decidua basalis",
      "Yolk sac wall"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Villi persist most prominently on the side associated with:",
    "c": [
      "Decidua parietalis",
      "Decidua basalis",
      "Decidua capsularis",
      "Cervical mucous plug"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Villi on the decidua capsularis side generally:",
    "c": [
      "Become whole placenta",
      "Form neural tube",
      "Regress, contributing to smooth chorion",
      "Become yolk sac"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "The chorionic plate is associated with:",
    "c": [
      "Maternal cervix",
      "Primitive streak",
      "Caudal neuropore",
      "Fetal surface and villous attachment"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "The umbilical cord attaches to placenta on its:",
    "c": [
      "Fetal surface",
      "Maternal surface only",
      "Cervical surface",
      "Decidua parietalis"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Fetal villous vessels connect with fetal circulation through:",
    "c": [
      "Maternal spiral arteries",
      "Umbilical vessels",
      "Vitelline duct only",
      "Uterine cervix"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Maternal blood bathing chorionic villi is in:",
    "c": [
      "Amniotic cavity",
      "Fetal capillaries",
      "Intervillous spaces",
      "Neural canal"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Maternal blood in intervillous spaces normally:",
    "c": [
      "Flows inside fetal capillaries",
      "Mixes freely with fetal blood",
      "Is in amniotic cavity",
      "Bathes villi without normally mixing with fetal blood"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "A secondary villus is composed of:",
    "c": [
      "Trophoblast plus mesoderm",
      "Trophoblast plus fetal vessels only",
      "Decidua plus amnion",
      "Endoderm plus neural crest"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "A primary villus is formed by:",
    "c": [
      "Mature fetal capillaries",
      "Trophoblast layers before mesoderm enters",
      "Only maternal blood",
      "Decidua basalis"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "The fetal component of placenta is derived mainly from:",
    "c": [
      "Decidua parietalis",
      "Decidua capsularis",
      "Chorion frondosum",
      "Myometrium"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Which tissue is maternal in origin?",
    "c": [
      "Chorionic plate",
      "Villous trophoblast",
      "Fetal capillary endothelium",
      "Decidua basalis"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "The chorion is formed by trophoblast and:",
    "c": [
      "Somatic extraembryonic mesoderm",
      "Foregut endoderm",
      "Neural crest",
      "Paraxial mesoderm only"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Chorionic villi are important because they:",
    "c": [
      "Form fetal spinal cord",
      "Provide interface for maternal-fetal exchange",
      "Become entire amniotic cavity",
      "Produce maternal endometrium"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "The placental barrier separates maternal blood from:",
    "c": [
      "Maternal endometrium",
      "Amniotic fluid",
      "Fetal blood in villous capillaries",
      "Yolk sac"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Fetal vessels in tertiary villi develop within the:",
    "c": [
      "Syncytiotrophoblast only",
      "Maternal decidua",
      "Amniotic epithelium",
      "Mesodermal core"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Which pair is correctly matched?",
    "c": [
      "Frondosum—villi-rich; laeve—smooth",
      "Laeve—villi-rich; frondosum—smooth",
      "Both mean decidua",
      "Both are neural tube parts"
    ],
    "subject": "Chorion and Chorionic Villi"
  },
  {
    "q": "Maternal blood surrounds chorionic villi in the:",
    "c": [
      "Amniotic cavity",
      "Intervillous space",
      "Yolk sac",
      "Uterine cavity after obliteration"
    ],
    "subject": "Chorion and Chorionic Villi"
  }
];
