const QUESTIONS = [
  {
    "q": "The placenta functions primarily in:",
    "c": [
      "Neural tube formation",
      "Fetal skeleton formation",
      "Exchange of gases, nutrients and waste",
      "Formation of maternal ovaries"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Maternal and fetal blood normally:",
    "c": [
      "Mix freely",
      "Are separated by placental barrier",
      "Are identical",
      "Flow in same capillaries"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Maternal blood surrounding villi is in the:",
    "c": [
      "Amniotic cavity",
      "Chorionic cavity",
      "Intervillous spaces",
      "Umbilical vein"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "The fetal surface of placenta is covered by:",
    "c": [
      "Decidua basalis",
      "Myometrium",
      "Cervical mucosa",
      "Amnion"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "The fetal placental surface is characterised by:",
    "c": [
      "Fetal blood vessels beneath amnion",
      "Cotyledons only",
      "Decidual septa only",
      "Exposed maternal arteries"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Rounded areas on the maternal placental surface are:",
    "c": [
      "Somites",
      "Cotyledons",
      "Neural folds",
      "Otic pits"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "The maternal surface commonly shows approximately:",
    "c": [
      "2–4 cotyledons",
      "5–8 cotyledons",
      "15–20 cotyledons",
      "50–60 cotyledons"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "The umbilical cord usually attaches near the:",
    "c": [
      "Maternal surface edge",
      "Cervix",
      "Decidua capsularis",
      "Centre of fetal surface"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "The placenta is generally described as:",
    "c": [
      "Disc-shaped",
      "Long hollow tube",
      "Paired kidney-shaped organ",
      "Flat neural plate"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Decidua is the:",
    "c": [
      "Fetal chorion",
      "Pregnancy-modified endometrium",
      "Myometrium",
      "Ovarian cortex"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Decidua basalis lies:",
    "c": [
      "Over embryo",
      "At cervix",
      "Beneath implantation site between conceptus and uterine muscle",
      "Within fetal liver"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Decidua capsularis:",
    "c": [
      "Forms maternal cotyledons",
      "Lies beneath placenta",
      "Forms fetal vessels",
      "Covers conceptus toward uterine cavity"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Decidua parietalis is:",
    "c": [
      "Remaining uterine lining away from implantation site",
      "Fetal placenta",
      "Chorionic plate",
      "Amnion"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Which decidual region contributes maternal part of placenta?",
    "c": [
      "Capsularis",
      "Basalis",
      "Parietalis",
      "All equally"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "The fetal part of placenta is associated with:",
    "c": [
      "Decidua basalis",
      "Myometrium",
      "Chorion frondosum and villi",
      "Decidua parietalis"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "The two major placental components are:",
    "c": [
      "Amnion and yolk sac",
      "Myometrium and cervix",
      "Neural tube and notochord",
      "Fetal chorion frondosum and maternal decidua basalis"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "As pregnancy progresses, decidua capsularis fuses with:",
    "c": [
      "Decidua parietalis",
      "Decidua basalis",
      "Myometrium",
      "Cervical mucous plug"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Fusion of capsularis and parietalis results in:",
    "c": [
      "Expansion of uterine cavity",
      "Obliteration of uterine cavity around enlarging sac",
      "Neural tube formation",
      "Yolk sac formation"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "As gestational sac enlarges, amnion eventually fuses with:",
    "c": [
      "Decidua basalis",
      "Myometrium",
      "Chorion",
      "Ovarian cortex"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "The mucous plug is located in the:",
    "c": [
      "Uterine fundus",
      "Intervillous space",
      "Amniotic cavity",
      "Cervix"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "The cervical mucous plug helps to:",
    "c": [
      "Limit ascending infection",
      "Form fetal capillaries",
      "Produce villi",
      "Close neural tube"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Placenta praevia refers to a placenta that is:",
    "c": [
      "In ovarian cortex",
      "Implanted low, approaching or covering internal cervical opening",
      "In fetal liver",
      "Attached to cord only"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "A low-lying placenta is clinically important because it may cause:",
    "c": [
      "Neural crest failure",
      "Syndactyly",
      "Bleeding",
      "Absence of fetal heart"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Cotyledons are:",
    "c": [
      "Brain vesicles",
      "Parts of amnion",
      "Found only on fetal surface",
      "Rounded lobules on maternal placental surface"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "The placental barrier separates maternal blood in intervillous spaces from:",
    "c": [
      "Fetal blood in villous capillaries",
      "Maternal and fetal amniotic cavities",
      "Decidua from myometrium",
      "Yolk sac from neural tube"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "The maternal part of placenta is derived from:",
    "c": [
      "Chorion laeve",
      "Decidua basalis",
      "Amnion",
      "Connecting stalk"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Chorionic plate and chorionic villi belong to the:",
    "c": [
      "Maternal decidua",
      "Myometrium",
      "Fetal component of placenta",
      "Cervical plug"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Early in development, chorionic villi:",
    "c": [
      "Only surround cord insertion",
      "Are absent until ninth week",
      "Occur only in decidua parietalis",
      "Cover much of chorion before regressing in some regions"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "Villi on decidua basalis side persist to form:",
    "c": [
      "Chorion frondosum",
      "Chorion laeve",
      "Decidua parietalis",
      "Amnion"
    ],
    "subject": "Placenta and Decidua"
  },
  {
    "q": "The smooth chorionic region where villi regress is:",
    "c": [
      "Frondosum",
      "Laeve",
      "Basalis",
      "Chorionic plate"
    ],
    "subject": "Placenta and Decidua"
  }
];
