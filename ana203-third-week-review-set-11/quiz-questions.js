const QUESTIONS = [
  {
    "q": "In vitro fertilization (IVF) involves:",
    "c": [
      "Fertilization outside the body followed by embryo transfer",
      "Fertilization in the ovary followed by tubal transfer",
      "Implantation into the cervix",
      "Injection of hormones into the uterus only"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "Embryo transfer after IVF commonly involves transfer of:",
    "c": [
      "A developing cleavage-stage embryo or blastocyst into the uterus",
      "An unfertilized primary oocyte into the ovary",
      "A corpus luteum into the uterus",
      "A mature sperm into the endometrium"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "Cryopreservation of embryos means:",
    "c": [
      "Freezing embryos for later use",
      "Destroying all blastomeres",
      "Removing the zona pellucida",
      "Inducing menstruation"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "Intracytoplasmic sperm injection is abbreviated:",
    "c": [
      "ICSI",
      "IVF",
      "IUD",
      "PGC"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "ICSI involves:",
    "c": [
      "Injecting a single sperm directly into an oocyte",
      "Placing sperm in the uterine cavity only",
      "Freezing the endometrium",
      "Removing the zona pellucida before ovulation"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "Assisted reproductive technology may include:",
    "c": [
      "IVF, embryo cryopreservation and ICSI",
      "Only natural conception",
      "Only hysterectomy",
      "Only menstrual cycle monitoring"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "A surrogate mother is involved in:",
    "c": [
      "Carrying a pregnancy for intended parent(s)",
      "Producing the sperm for fertilization",
      "Forming the primitive streak",
      "Producing the zona pellucida"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "Cleavage transforms the large unicellular zygote into a:",
    "c": [
      "Multicellular embryo",
      "Larger single cell",
      "Mature fetus immediately",
      "Placenta only"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "During cleavage, the blastomeres become:",
    "c": [
      "Smaller as cell number increases",
      "Larger while cell number remains fixed",
      "Multinucleated syncytium",
      "Maternal endometrial cells"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "The first mitotic division is approximately:",
    "c": [
      "30 hours after fertilization",
      "3 days before fertilization",
      "7 days after implantation",
      "14 days after ovulation"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "Compaction is associated with the:",
    "c": [
      "Third cleavage",
      "First meiotic division",
      "Formation of primitive streak",
      "Formation of chorionic villi"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "The notes describe the morula as containing approximately:",
    "c": [
      "12–16 cells",
      "2 cells only",
      "4 cells only",
      "1000 cells"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "The notes place the morula in the uterine cavity by approximately:",
    "c": [
      "Day 3",
      "Day 1",
      "Day 10",
      "Day 14"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "Mosaicism during cleavage refers to:",
    "c": [
      "Different embryonic cell lines having different chromosome complements",
      "All cells having identical mutations",
      "Formation of two separate placentas",
      "Fusion of the pronuclei"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "Mosaicism can arise from errors occurring during:",
    "c": [
      "Early mitotic cell divisions",
      "Ovulation only",
      "Menstruation only",
      "Implantation of the placenta after birth"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "An ectopic pregnancy is implantation:",
    "c": [
      "Outside the normal uterine cavity",
      "Within the endometrial cavity",
      "Only in the fundus",
      "Within the amniotic cavity"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "The most common site of ectopic pregnancy is the:",
    "c": [
      "Uterine tube",
      "Ovary",
      "Cervix",
      "Peritoneal cavity"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "Other possible ectopic implantation sites include the:",
    "c": [
      "Ovary, cervix and peritoneal cavity",
      "Liver, spleen and lung only",
      "Myometrium only",
      "Amniotic cavity only"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "An ovarian ectopic pregnancy is implantation on or within the:",
    "c": [
      "Ovary",
      "Cervix",
      "Endometrium",
      "Vagina"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "A cervical ectopic pregnancy is implantation in the:",
    "c": [
      "Cervix",
      "Ovary",
      "Ampulla",
      "Peritoneal cavity"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "The endometrial cycle occurs:",
    "c": [
      "Alongside the ovarian cycle",
      "Only after menopause",
      "Only during pregnancy",
      "Independently of ovarian hormones"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "The notes give a typical menstrual cycle duration range of:",
    "c": [
      "23–35 days",
      "7–10 days",
      "40–60 days",
      "90–120 days"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "The menstrual cycle begins at:",
    "c": [
      "Puberty",
      "Fertilization",
      "Menopause",
      "Implantation"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "The menstrual cycle ends at:",
    "c": [
      "Menopause",
      "Ovulation",
      "Menarche",
      "Fertilization"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "The endometrial cycle is regulated chiefly by:",
    "c": [
      "Oestrogen and progesterone",
      "Insulin and glucagon",
      "Thyroxine and calcitonin",
      "Adrenaline and noradrenaline"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "The menstrual cycle and ovarian cycle:",
    "c": [
      "Occur simultaneously and are coordinated",
      "Are unrelated",
      "Occur only in different years",
      "Both stop at ovulation"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "A conceptus that implants in the uterine tube is an example of:",
    "c": [
      "Ectopic pregnancy",
      "Normal intrauterine implantation",
      "Molar pregnancy by definition",
      "Conjoined twinning"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "The key difference between IVF and ICSI is that ICSI:",
    "c": [
      "Directly injects one sperm into the oocyte",
      "Always uses two oocytes",
      "Transfers an embryo to the cervix",
      "Does not involve fertilization"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "Embryo cryopreservation is useful because it allows:",
    "c": [
      "Storage of embryos for possible later transfer",
      "Immediate conversion into gametes",
      "Formation of the corpus albicans",
      "Prevention of all genetic disorders"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  },
  {
    "q": "Which is a correct assisted reproductive technology pairing?",
    "c": [
      "IVF—fertilization outside the body",
      "ICSI—freezing of embryos only",
      "Cryopreservation—sperm injection",
      "Surrogacy—formation of the primitive streak"
    ],
    "subject": "Assisted Reproduction, Cleavage and Ectopic Pregnancy"
  }
];
