const QUESTIONS = [
  {
    "q": "The avascular area appearing on the ovarian surface before rupture is the:",
    "c": [
      "Ampulla",
      "Isthmus",
      "Cumulus",
      "Stigma"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "The stigma is avascular because it:",
    "c": [
      "Is outside the ovary",
      "Contains only oocytes",
      "Lacks blood vessels",
      "Contains no follicle"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Which enzyme weakens collagen in the follicular wall?",
    "c": [
      "GDF-9",
      "Collagenase",
      "Aromatase",
      "Acrosin"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Which mediators also contribute to follicular rupture?",
    "c": [
      "hCG",
      "ZP3",
      "FSH only",
      "Prostaglandins"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Prostaglandins are associated with contractions of:",
    "c": [
      "Endometrial glands only",
      "Fimbrial bones",
      "Ovarian smooth muscle",
      "Sperm nuclei"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "The oocyte is expelled with granulosa cells from the:",
    "c": [
      "Corpus atreticum",
      "Cumulus oophorus",
      "Corpus albicans",
      "Theca externa"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Granulosa cells surrounding the zona pellucida form the:",
    "c": [
      "Corpus luteum",
      "Stigma",
      "Corpus albicans",
      "Corona radiata"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "The zona pellucida is a:",
    "c": [
      "Fibrotic scar",
      "Blood vessel",
      "Glycoprotein coat",
      "Muscular layer"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "The ruptured follicle's granulosa and theca interna cells form the:",
    "c": [
      "Zona pellucida",
      "Corpus luteum",
      "Corpus albicans",
      "Corpus atreticum"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "During corpus luteum formation, these cells become:",
    "c": [
      "Avascular and inert",
      "Sperm-producing",
      "Ciliated",
      "Vascularized and luteinized"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "The corpus luteum secretes mainly:",
    "c": [
      "GnRH and hCG",
      "Testosterone only",
      "Progesterone and some estrogen",
      "FSH and LH"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Corpus luteum hormones establish a uterine:",
    "c": [
      "Proliferative state only",
      "Secretory state",
      "Menstrual state",
      "Atretic state"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Which structures sweep over the ovary to collect the oocyte?",
    "c": [
      "Cervical folds",
      "Endometrial glands",
      "Ovarian follicles",
      "Fimbriae"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Oocyte movement through the tube is assisted by:",
    "c": [
      "Collagenase only",
      "FSH alone",
      "Cilia and rhythmic muscular contractions",
      "Sperm only"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "A fertilized oocyte reaches the uterus in approximately:",
    "c": [
      "4 weeks",
      "3–4 days",
      "3–4 hours",
      "9 days"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "If fertilization does not occur, the corpus luteum reaches peak development at about:",
    "c": [
      "3 hours",
      "4 months",
      "One year",
      "9 days"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Regression of the corpus luteum is called:",
    "c": [
      "Capacitation",
      "Ovulation",
      "Luteolysis",
      "Luteinization"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "The fibrotic remnant after corpus luteum regression is the:",
    "c": [
      "Corona radiata",
      "Corpus albicans",
      "Corpus atreticum",
      "Graafian follicle"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Menstruation follows a fall in:",
    "c": [
      "hCG",
      "GnRH alone",
      "Testosterone",
      "Progesterone"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Which embryonic tissue secretes hCG?",
    "c": [
      "Theca interna",
      "Corona radiata",
      "Syncytiotrophoblast",
      "Granulosa cells"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "hCG maintains the corpus luteum by:",
    "c": [
      "Forming a new follicle",
      "Preventing its degeneration",
      "Causing immediate luteolysis",
      "Stopping progesterone"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "By the end of month three, the pregnancy corpus luteum may reach:",
    "c": [
      "One-tenth ovarian size",
      "The size of both ovaries",
      "No measurable size",
      "One-third to one-half ovarian size"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "The placenta takes over progesterone production around the end of month:",
    "c": [
      "Two",
      "Nine",
      "Four",
      "One"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Removal of the corpus luteum before placental takeover may cause:",
    "c": [
      "Follicular recruitment",
      "Pregnancy loss",
      "Multiple ovulation",
      "Capacitation"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Normal fertilization usually occurs in the:",
    "c": [
      "Cervix",
      "Uterine cavity",
      "Vagina",
      "Ampulla"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "The ampulla is described as the tube's:",
    "c": [
      "Cervical opening",
      "Ovarian cortex",
      "Widest part near the ovary",
      "Narrowest part near uterus"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Sperm may remain viable in the female tract for about:",
    "c": [
      "2 months",
      "2 days",
      "2 hours",
      "2 weeks"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Approximately what proportion of deposited sperm reach the uterine tube?",
    "c": [
      "10%",
      "25%",
      "50%",
      "1%"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "Sperm transport is assisted by:",
    "c": [
      "Endometrial shedding",
      "Corpus albicans",
      "Uterine and tubal contractions",
      "Ovarian follicles"
    ],
    "subject": "Ovulation and Corpus Luteum"
  },
  {
    "q": "The notes give a sperm transport interval of approximately:",
    "c": [
      "3–4 months",
      "30 minutes to 6 days",
      "Only 30 seconds",
      "Exactly 2 weeks"
    ],
    "subject": "Ovulation and Corpus Luteum"
  }
];
