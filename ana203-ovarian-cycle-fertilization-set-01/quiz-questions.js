const QUESTIONS = [
  {
    "q": "Which hormone begins the ovarian-cycle control pathway from the hypothalamus?",
    "c": [
      "LH",
      "GnRH",
      "hCG",
      "FSH"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "GnRH stimulates release of FSH and LH from the:",
    "c": [
      "Uterine tube",
      "Posterior pituitary",
      "Anterior pituitary",
      "Ovary"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "FSH and LH are collectively called:",
    "c": [
      "Progestins",
      "Androgens",
      "Prostaglandins",
      "Gonadotropins"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Approximately how many primary/pre-antral follicles are recruited early in a typical cycle?",
    "c": [
      "1–2",
      "5–8",
      "15–20",
      "50–60"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Primordial-to-primary follicle development is described as:",
    "c": [
      "LH-dependent only",
      "hCG-dependent",
      "FSH-dependent",
      "FSH-independent"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Further growth of primary follicles is dependent mainly on:",
    "c": [
      "FSH",
      "hCG",
      "Progesterone",
      "Prolactin"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Degeneration of a follicle that fails to continue development is called:",
    "c": [
      "Luteinization",
      "Ovulation",
      "Atresia",
      "Capacitation"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Usually, how many recruited follicles become dominant and ovulate?",
    "c": [
      "Several dozen",
      "One",
      "None",
      "All recruited follicles"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "The remnant of a degenerating atretic follicle is termed:",
    "c": [
      "Corona radiata",
      "Corpus luteum",
      "Corpus atreticum",
      "Corpus albicans"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Which cells proliferate in response to FSH?",
    "c": [
      "Sperm cells",
      "Syncytiotrophoblast",
      "Granulosa cells",
      "Fimbrial cells"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Which factor is associated with granulosa-cell proliferation in the notes?",
    "c": [
      "ZP3",
      "GDF-9",
      "hCG",
      "Acrosin"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "GDF-9 belongs to the:",
    "c": [
      "Steroid family",
      "Prostaglandin family",
      "TGF-beta family",
      "Gonadotropin family"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "In the two-cell theory, LH acts mainly on:",
    "c": [
      "Theca interna cells",
      "Oocyte chromosomes",
      "Fimbriae",
      "Granulosa cells"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Theca interna cells produce which androgen precursors under LH stimulation?",
    "c": [
      "FSH and GnRH",
      "Estrone and estradiol",
      "Androstenedione and testosterone",
      "Progesterone and hCG"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "In the two-cell theory, FSH acts mainly on:",
    "c": [
      "Theca externa",
      "Fimbriae",
      "Cortical granules",
      "Granulosa cells"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Which enzyme converts androgen precursors into estrogens in granulosa cells?",
    "c": [
      "Acrosin",
      "Aromatase",
      "Collagenase",
      "Trypsin"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Which estrogen is identified as the main and most potent estrogen?",
    "c": [
      "Progesterone",
      "Testosterone",
      "Estrone",
      "17β-estradiol"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Estrogen stimulates which endometrial phase?",
    "c": [
      "Proliferative",
      "Menstrual",
      "Luteolytic",
      "Atretic"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Estrogen makes cervical mucus:",
    "c": [
      "Unchanged in all cases",
      "Thicker",
      "Thinner",
      "Absent permanently"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "High estrogen near midcycle produces which feedback effect?",
    "c": [
      "Negative feedback only",
      "No feedback",
      "Feedback on posterior pituitary only",
      "Positive feedback"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Which hormone shows the prominent midcycle surge?",
    "c": [
      "Prolactin",
      "LH",
      "hCG",
      "Progesterone"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "The mature vesicular follicle is also called the:",
    "c": [
      "Corpus albicans",
      "Corpus atreticum",
      "Graafian follicle",
      "Primordial follicle"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "The mature Graafian follicle is approximately:",
    "c": [
      "5 mm",
      "10 mm",
      "25 mm",
      "50 mm"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Mittelschmerz is:",
    "c": [
      "Menstrual flow",
      "Sperm capacitation",
      "Midcycle pain",
      "Implantation bleeding"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "A rise in basal body temperature is associated with:",
    "c": [
      "Before puberty",
      "Follicular atresia only",
      "Fertilization only",
      "After ovulation"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Some women fail to ovulate because of low:",
    "c": [
      "ZP3",
      "Gonadotropins",
      "Acrosin",
      "Cortical granules"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Gonadotropin stimulation can lead to:",
    "c": [
      "No follicular growth",
      "Permanent luteolysis",
      "Loss of all oocytes",
      "Multiple ovulations"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "The LH surge causes the primary oocyte to complete:",
    "c": [
      "Meiosis I",
      "Meiosis II",
      "Mitosis",
      "Cleavage"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "After meiosis I, the secondary oocyte begins:",
    "c": [
      "Implantation",
      "Capacitation",
      "Meiosis II",
      "Mitosis"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  },
  {
    "q": "Before ovulation, the secondary oocyte arrests at:",
    "c": [
      "Metaphase II",
      "Prophase I",
      "Metaphase I",
      "Anaphase I"
    ],
    "subject": "Ovarian Cycle and Follicular Development"
  }
];
