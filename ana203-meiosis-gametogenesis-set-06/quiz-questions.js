const QUESTIONS = [
  {
    "q": "At days 22–23, which feature is conspicuous?",
    "c": [
      "Mature fingers",
      "Fully formed ears",
      "Somites producing surface elevations",
      "Fully formed face"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "Around day 24, which structures become distinct?",
    "c": [
      "Mandibular and hyoid arches",
      "Mature digits",
      "Placental cotyledons",
      "Cerebral hemispheres"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "The mandibular process contributes to the:",
    "c": [
      "Upper jaw only",
      "Lower jaw",
      "Thyroid gland",
      "Cerebellum"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "The maxillary process contributes to the:",
    "c": [
      "Lower jaw",
      "Spinal cord",
      "Upper jaw",
      "Urinary bladder"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "The first pharyngeal arch is also called the:",
    "c": [
      "Hyoid arch",
      "Aortic arch",
      "Third arch",
      "Mandibular arch"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "By approximately day 26, the embryo commonly has:",
    "c": [
      "C-shaped curvature",
      "Separated fingers",
      "Mature external nose",
      "Fully formed placenta"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "The cranial neuropore closes by about:",
    "c": [
      "Day 18",
      "Day 25",
      "Day 32",
      "Day 40"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "Around day 26, the forebrain produces:",
    "c": [
      "No external change",
      "A visible elevation",
      "The lower jaw",
      "The umbilical cord"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "Limb buds first become recognizable as:",
    "c": [
      "Fully formed hands",
      "Mature long bones",
      "Small body-wall swellings",
      "Digital ridges only"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "Otic pits are associated with development of the:",
    "c": [
      "Lens",
      "Thyroid",
      "Liver",
      "Ear"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "By approximately day 28, which feature is expected?",
    "c": [
      "Leg buds and fourth pair of pharyngeal arches",
      "Mature fingers",
      "Fully formed placenta",
      "Skull ossification"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "Lens placodes contribute to the:",
    "c": [
      "Internal ear",
      "Lens of eye",
      "Cerebellum",
      "Posterior pituitary"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "During week 5, rapid head enlargement is mainly related to growth of the:",
    "c": [
      "Liver",
      "Kidneys",
      "Brain",
      "Lungs"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "The second (hyoid) arch overgrows which arches to form cervical sinus?",
    "c": [
      "First and second",
      "Second and fifth",
      "First and third",
      "Third and fourth"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "The cervical sinus forms due to overgrowth of the:",
    "c": [
      "Second pharyngeal arch",
      "First pharyngeal arch",
      "Sixth arch",
      "Mandibular process"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "Forelimb hand plates during week 5 are:",
    "c": [
      "Fully separated fingers",
      "Paddle-shaped",
      "Mature with nails",
      "Absent"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "During week 6, forelimbs show:",
    "c": [
      "No differentiation",
      "Adult proportions",
      "Regional differentiation with elbow and wrist areas",
      "Only fully formed digits"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "Digital rays in hand plates represent future:",
    "c": [
      "Ribs",
      "Vertebrae",
      "Auditory ossicles",
      "Fingers"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "Persistence of tissue between developing digits can result in:",
    "c": [
      "Syndactyly",
      "Anencephaly",
      "Spina bifida",
      "Placenta praevia"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "The external auditory meatus develops in relation to the:",
    "c": [
      "Lens placode",
      "First pharyngeal cleft",
      "Neural groove",
      "Cloacal membrane"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "The auricle develops from swellings associated with the:",
    "c": [
      "Neural tube",
      "Foregut",
      "Pharyngeal arches around first cleft",
      "Primitive streak"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "The eye becomes more obvious during week 6 partly because of:",
    "c": [
      "Lens capsule only",
      "Optic nerve at birth",
      "Caudal neuropore closure",
      "Retinal pigment"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "During week 6, the head bends over the:",
    "c": [
      "Heart prominence",
      "Umbilical cord",
      "Liver hilum",
      "Cloacal membrane"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "Which change begins during week 6?",
    "c": [
      "Embryo becomes flat disc",
      "Trunk and neck begin to straighten",
      "Placenta disappears",
      "All somites vanish"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "Somites remain particularly conspicuous in which region during week 6?",
    "c": [
      "Cranial region only",
      "Upper limb only",
      "Lumbosacral region",
      "Placental plate"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "The first three pairs of pharyngeal arches are visible by approximately:",
    "c": [
      "Day 18",
      "Day 20",
      "Day 22",
      "Day 26"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "The fourth pair of arches and leg buds are visible by approximately:",
    "c": [
      "Day 28",
      "Day 18",
      "Day 21",
      "Week 9"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "A paddle-shaped hand plate with digital rays suggests approximately:",
    "c": [
      "Day 15",
      "Week 6",
      "Week 12",
      "Birth"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "Hindlimb development compared with forelimb development is generally:",
    "c": [
      "Earlier",
      "Identical in every detail",
      "Somewhat later",
      "Derived from neural tube"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  },
  {
    "q": "Which combination is most consistent with week 5?",
    "c": [
      "Mature digits and nails",
      "Complete fetal growth",
      "Loss of all arches",
      "Rapid head growth and paddle-shaped hand plates"
    ],
    "subject": "Early Embryonic Development: Days 22–Week 6"
  }
];
