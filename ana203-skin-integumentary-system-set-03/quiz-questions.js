const QUESTIONS = [
  {
    "q": "Hair follicles begin developing around:",
    "c": [
      "Weeks 4–6",
      "Weeks 9–12",
      "Weeks 16–20",
      "Weeks 32–36"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Hair buds or hair germs arise as solid cylindrical downgrowths of the:",
    "c": [
      "Stratum basale",
      "Stratum corneum",
      "Reticular dermis",
      "Hypodermis"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Hair buds grow into the dermis in a:",
    "c": [
      "Straight upward direction",
      "Horizontal direction only",
      "Oblique direction",
      "Circular direction"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "The deep end of a developing hair follicle becomes:",
    "c": [
      "A sebaceous duct",
      "A nail matrix",
      "A sweat pore",
      "A club-shaped hair bulb"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "The hair bulb invaginates over a condensation of dermal mesenchyme called the:",
    "c": [
      "Dermal hair papilla",
      "Dermal root sheath",
      "Mammary pit",
      "Epidermal ridge"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "The dermal hair papilla supplies the developing hair with:",
    "c": [
      "Melanin and keratohyalin",
      "Blood vessels and nerves",
      "Sebum and sweat",
      "Collagen only"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Central cells of the hair bulb keratinize to form the:",
    "c": [
      "Hair root sheath",
      "Arrector pili",
      "Hair shaft",
      "Dermal papilla"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Peripheral cells of the hair bulb form the epithelial:",
    "c": [
      "Hair shaft",
      "Sebaceous gland",
      "Dermal papilla",
      "Hair root sheath"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "The surrounding mesenchyme forms the dermal root sheath and:",
    "c": [
      "Smooth muscle of arrector pili",
      "Hair shaft",
      "Epithelial root sheath",
      "Nail plate"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "The arrector pili is a:",
    "c": [
      "Sebaceous gland",
      "Smooth muscle",
      "Sensory receptor",
      "Sweat duct"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Lanugo is described as:",
    "c": [
      "Pigmented terminal hair",
      "A type of sweat gland",
      "Fine, unpigmented fetal hair",
      "A layer of epidermal cells"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Lanugo first appears around:",
    "c": [
      "Week 4",
      "Week 8",
      "Week 21",
      "Week 12"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Lanugo first appears especially on the:",
    "c": [
      "Eyebrows and upper lip",
      "Palms and soles",
      "Scalp and back only",
      "Fingertips"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Lanugo reaches its peak abundance around:",
    "c": [
      "Weeks 9–12",
      "Weeks 17–20",
      "Weeks 28–32",
      "Weeks 35–36"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Lanugo helps anchor:",
    "c": [
      "Sebum",
      "Dermal papillae",
      "Vernix caseosa",
      "The nail plate"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Lanugo is normally shed:",
    "c": [
      "During week 12",
      "At week 20",
      "During week 28",
      "Before birth"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "After lanugo is shed, it is replaced by:",
    "c": [
      "Vellus and terminal hairs",
      "Only lanugo hair",
      "Nail keratin",
      "Epidermal ridges"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Sebaceous glands develop as lateral cellular buds from the:",
    "c": [
      "Dermal hair papilla",
      "Epithelial wall of developing hair follicles",
      "Nail matrix",
      "Sweat gland duct"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Sebaceous glands and hair follicles together form the:",
    "c": [
      "Mammary unit",
      "Dermal papillary unit",
      "Pilosebaceous unit",
      "Epidermal ridge"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Sebum is produced through:",
    "c": [
      "Merocrine secretion",
      "Apocrine secretion",
      "Endocrine release",
      "Holocrine secretion"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Holocrine secretion involves:",
    "c": [
      "Degeneration of central cells",
      "Contraction of myoepithelial cells",
      "Migration of neural crest cells",
      "Canalization of ducts"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Sebum coats the skin:",
    "c": [
      "Only after puberty",
      "In utero",
      "Only after birth",
      "Only during adolescence"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Eccrine sweat glands develop around:",
    "c": [
      "Weeks 4–6",
      "Weeks 9–12",
      "Weeks 16–20",
      "Weeks 32–36"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Eccrine sweat glands develop across:",
    "c": [
      "Only the axilla",
      "Only the areola",
      "Only the perianal region",
      "Almost the entire body surface"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Eccrine glands begin as:",
    "c": [
      "Solid epidermal cords growing straight down into deep dermis",
      "Lateral buds from hair follicles",
      "Neural crest cell clusters",
      "Mammary ridges"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "The tips of developing eccrine cords coil to form:",
    "c": [
      "Hair bulbs",
      "Secretory acini",
      "Nail folds",
      "Dermal papillae"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "The central cells of eccrine gland cords canalize to form:",
    "c": [
      "Sebaceous lobules",
      "Hair shafts",
      "Ducts",
      "Mammary pits"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Eccrine secretory cells and myoepithelial cells are derived from:",
    "c": [
      "Neural crest",
      "Mesoderm only",
      "Bone marrow progenitors",
      "Surface ectoderm"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Eccrine glands are anatomically formed by approximately:",
    "c": [
      "Week 28",
      "Week 12",
      "Week 17",
      "Week 36"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  },
  {
    "q": "Eccrine sweat glands become functionally active:",
    "c": [
      "During week 16",
      "Shortly after birth",
      "At week 28 in utero",
      "Only at puberty"
    ],
    "subject": "Hair, Glands, Mammary Glands and Nails"
  }
];
