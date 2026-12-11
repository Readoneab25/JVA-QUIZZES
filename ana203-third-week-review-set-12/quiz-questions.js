const QUESTIONS = [
  {
    "q": "The three principal phases of the endometrial cycle are:",
    "c": [
      "Menstrual, proliferative and secretory",
      "Follicular, ovulatory and luteal only",
      "Gastrulation, neurulation and organogenesis",
      "Primary, secondary and tertiary"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "The menstrual phase normally lasts approximately:",
    "c": [
      "3–7 days",
      "9–14 days",
      "20–25 days",
      "28–35 days"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "The notes give a typical menstrual blood loss range of:",
    "c": [
      "20–80 mL",
      "1–5 mL",
      "100–200 mL",
      "250–500 mL"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "A fall in progesterone near the end of a non-pregnant cycle follows degeneration of the:",
    "c": [
      "Corpus luteum",
      "Corpus albicans",
      "Graafian follicle before ovulation",
      "Primitive streak"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "The corpus albicans is associated with:",
    "c": [
      "Regression of the corpus luteum",
      "Formation of the blastocyst",
      "Implantation of the embryo",
      "Formation of the notochord"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "A decline in progesterone and oestrogen contributes to:",
    "c": [
      "Menstruation",
      "Ovulation immediately",
      "Formation of primary villi",
      "Gastrulation"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "During menstruation, the endometrium sheds its:",
    "c": [
      "Compact and spongy functional layers",
      "Entire myometrium",
      "Entire perimetrium",
      "Basal layer completely"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "The endometrial layer that is retained and supports regeneration after menstruation is the:",
    "c": [
      "Basal layer",
      "Entire functional layer",
      "Myometrium",
      "Perimetrium"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "Menstrual bleeding is associated with rupture of:",
    "c": [
      "Endometrial capillaries and spiral vessels",
      "Ovarian arteries only",
      "Umbilical arteries",
      "Fetal coronary arteries"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "As progesterone falls, the spiral arteries:",
    "c": [
      "Constrict",
      "Remain permanently dilated",
      "Become umbilical arteries",
      "Turn into lymphatics"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "Reduced glandular activity and ischemic necrosis affect the:",
    "c": [
      "Superficial endometrium",
      "Entire myometrium",
      "Ovary cortex only",
      "Cervical cartilage"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "The proliferative phase occurs alongside maturation of the:",
    "c": [
      "Ovarian follicle",
      "Corpus albicans",
      "Placental villi",
      "Primitive streak"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "The proliferative phase is driven mainly by:",
    "c": [
      "Oestrogen from developing follicles",
      "Progesterone from corpus albicans",
      "hCG from syncytiotrophoblast",
      "Oxytocin from the posterior pituitary"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "During the proliferative phase, the endometrium is reconstructed from the:",
    "c": [
      "Basal layer",
      "Perimetrium",
      "Myometrium",
      "Cervical epithelium"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "The endometrium increases approximately how many fold in thickness during the proliferative phase according to the notes?",
    "c": [
      "2–3 fold",
      "No increase",
      "10–15 fold",
      "100 fold"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "The notes give the proliferative phase a duration of approximately:",
    "c": [
      "9 days",
      "1 day",
      "3–7 days",
      "21 days"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "The secretory phase coincides with formation and function of the:",
    "c": [
      "Corpus luteum",
      "Corpus albicans only",
      "Primitive streak",
      "Blastocyst"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "The principal hormone driving the secretory transformation of endometrium is:",
    "c": [
      "Progesterone",
      "FSH",
      "LH alone",
      "GnRH"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "Progesterone stimulates endometrial glandular epithelium to secrete material rich in:",
    "c": [
      "Glycogen",
      "Bile salts",
      "Keratin",
      "Haemoglobin"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "During the secretory phase, endometrial glands become:",
    "c": [
      "Tortuous and enlarged",
      "Straight and absent",
      "Completely atrophic",
      "Replaced by trophoblast"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "The secretory endometrium is described as becoming:",
    "c": [
      "Thick and velvet-like",
      "Thin and avascular",
      "Completely shed",
      "Cartilaginous"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "During the secretory phase, spiral arteries become:",
    "c": [
      "Coiled and extend into the compact layer",
      "Straight and disappear",
      "Umbilical arteries",
      "Part of the myometrium"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "Which phase is most directly associated with regeneration of endometrium after menstruation?",
    "c": [
      "Proliferative phase",
      "Menstrual phase",
      "Late secretory phase",
      "Menopause"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "Which phase prepares the endometrium for possible implantation through progesterone action?",
    "c": [
      "Secretory phase",
      "Menstrual phase",
      "Early proliferative phase only",
      "Anovulatory phase"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "If fertilization does not occur, the corpus luteum:",
    "c": [
      "Regresses",
      "Is rescued by hCG",
      "Becomes the placenta",
      "Forms the amnion"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "If fertilization occurs and pregnancy is established, the corpus luteum is:",
    "c": [
      "Maintained initially",
      "Immediately converted to corpus albicans",
      "Always removed",
      "Replaced by the primitive streak"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "A fall in ovarian steroid hormones causes endometrial:",
    "c": [
      "Ischemia and shedding",
      "Permanent thickening",
      "Formation of neural plate",
      "Formation of chorionic villi"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "The compact and spongy layers are components of the:",
    "c": [
      "Functional endometrium",
      "Myometrium",
      "Perimetrium",
      "Ovarian cortex"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "Which hormone is chiefly responsible for proliferative regrowth of the endometrium?",
    "c": [
      "Oestrogen",
      "Progesterone alone",
      "hCG",
      "Prolactin"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  },
  {
    "q": "Which pairing is correct?",
    "c": [
      "Proliferative phase—oestrogen",
      "Secretory phase—FSH alone",
      "Menstrual phase—high progesterone",
      "Secretory phase—corpus albicans"
    ],
    "subject": "Menstrual Cycle: Phases and Endometrial Changes"
  }
];
