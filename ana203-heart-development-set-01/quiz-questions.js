const QUESTIONS = [
  {
    "subject": "Heart Development",
    "q": "A developing embryo is examined for the origin of the heart. Which embryonic tissue in the cardiogenic area gives rise to the heart?",
    "c": [
      "Surface ectoderm",
      "Somatic mesoderm",
      "Intermediate mesoderm",
      "Splanchnic mesoderm"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "The cardiogenic area is being located in an early embryo. Which description correctly states its position relative to the buccal membrane?",
    "c": [
      "Inside the buccal membrane",
      "Caudal to the buccal membrane",
      "Dorsal to the buccal membrane",
      "Cranial to the buccal membrane"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "At approximately day 18, what is the earliest visible arrangement of the developing heart primordium described in the notes?",
    "c": [
      "Four separate cardiac chambers",
      "A completed bulboventricular loop",
      "One fully fused endocardial tube",
      "Two angioblastic cords"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "What developmental change converts each initially solid angioblastic cord into a heart tube?",
    "c": [
      "Septation",
      "Looping",
      "Atresia",
      "Canalization"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Before lateral folding brings the two heart tubes together, which embryonic movement changes the position of the developing heart toward the ventral aspect?",
    "c": [
      "Neural tube closure",
      "Lateral folding",
      "Limb bud formation",
      "Head folding"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which movement brings the two laterally positioned heart tubes toward the midline so that they can unite?",
    "c": [
      "Caudal folding only",
      "Head folding",
      "Neural crest migration",
      "Lateral folding"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "What is the direct result when the two developing heart tubes fuse in the midline?",
    "c": [
      "Two independent ventricular tubes",
      "The coronary sinus",
      "A completed four-chambered heart",
      "A single endocardial heart tube"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "In which direction does fusion of the two heart tubes proceed?",
    "c": [
      "Dorsoventral",
      "Right-to-left",
      "Caudo-cranial",
      "Cranio-caudal"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Around which time does the single primitive heart tube begin to beat?",
    "c": [
      "End of the second month",
      "End of the fifth week",
      "Day 18",
      "Days 22–23"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "According to the supplied notes, when does blood flow through the developing heart begin?",
    "c": [
      "Only after the fifth week",
      "At the beginning of the second week",
      "After all four chambers are separated",
      "At the beginning of the fourth week"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Why does the primitive heart tube bend and loop as it develops?",
    "c": [
      "The pericardial sac disappears completely",
      "It grows more slowly than the pericardial sac",
      "The endocardial cushions pull it into a loop",
      "It grows faster than the pericardial sac containing it"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which sequence correctly lists the five primitive heart tube dilatations from caudal to cranial?",
    "c": [
      "Truncus arteriosus → bulbus cordis → common ventricle → common atrium → sinus venosus",
      "Sinus venosus → common ventricle → common atrium → bulbus cordis → truncus arteriosus",
      "Common atrium → sinus venosus → bulbus cordis → truncus arteriosus → common ventricle",
      "Sinus venosus → common atrium → common ventricle → bulbus cordis → truncus arteriosus"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which structure represents the venous or blood-receiving end of the primitive heart tube?",
    "c": [
      "Common ventricle",
      "Sinus venosus",
      "Bulbus cordis",
      "Truncus arteriosus"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which dilatation is the most cranial part of the primitive heart tube and contributes to the arterial outflow region?",
    "c": [
      "Truncus arteriosus",
      "Common atrium",
      "Common ventricle",
      "Sinus venosus"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Rapid growth of which two regions contributes most directly to formation of the bulboventricular loop?",
    "c": [
      "Truncus arteriosus and sinus venosus",
      "Common atrium and truncus arteriosus",
      "Bulbus cordis and common ventricle",
      "Sinus venosus and common atrium"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which sequence best describes the general change in shape during primitive heart looping?",
    "c": [
      "U-shaped loop → two separate tubes → straight tube",
      "Two tubes → four straight tubes → circular tube",
      "Straight tube → U-shaped loop → more pronounced S-shaped configuration",
      "S-shaped tube → straight tube → U-shaped loop"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "After looping, how are the caudal components of the heart tube, including the atrium and sinus venosus, repositioned relative to the more cranial components?",
    "c": [
      "They become ventral to the umbilical cord",
      "They come to lie dorsal to the truncus arteriosus, bulbus cordis and ventricle",
      "They move outside the pericardial sac",
      "They remain entirely cranial to the truncus arteriosus"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which three components make up the sinus venosus?",
    "c": [
      "Central body, right horn and left horn",
      "Bulbus cordis, truncus arteriosus and common atrium",
      "Superior vena cava, inferior vena cava and aorta",
      "Right atrium, left atrium and common ventricle"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which part of the sinus venosus enlarges and becomes incorporated into the adult right atrium?",
    "c": [
      "Right horn",
      "Central body only",
      "Truncus arteriosus",
      "Left horn"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "The smooth posterior wall of the adult right atrium is called the sinus venarum. Which embryonic structure forms it?",
    "c": [
      "Right horn of the sinus venosus",
      "Common ventricle",
      "Truncus arteriosus",
      "Left horn of the sinus venosus"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which adult structure develops from the left horn and central body of the sinus venosus, according to the supplied notes?",
    "c": [
      "Pulmonary trunk",
      "Crista terminalis",
      "Coronary sinus",
      "Sinus venarum"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "A developing venous channel receives blood returning from the fetal body. Which embryonic venous system is associated with this drainage?",
    "c": [
      "Pulmonary veins",
      "Common cardinal veins",
      "Umbilical veins",
      "Vitelline veins"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which embryonic veins drain the yolk sac and contribute to the portal venous system?",
    "c": [
      "Vitelline veins",
      "Pulmonary veins",
      "Common cardinal veins",
      "Umbilical veins"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which statement correctly describes the direction and oxygenation of blood carried by the umbilical vein?",
    "c": [
      "It carries oxygenated blood from the placenta toward the fetus",
      "It carries blood from the fetal heart to the dorsal aorta",
      "It drains blood from the myocardium into the right atrium",
      "It carries deoxygenated blood from the fetus toward the placenta"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which pathway correctly represents the main arterial outflow route described in the notes?",
    "c": [
      "Heart → umbilical vein → aortic arches → placenta",
      "Heart → aortic sac → aortic arches → dorsal aorta",
      "Heart → coronary sinus → aortic sac → dorsal aorta",
      "Heart → dorsal aorta → aortic sac → aortic arches"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "A section of the right atrium shows a smooth posterior region and a rough anterior region. Which pairing of embryonic origins is correct?",
    "c": [
      "Smooth part: bulbus cordis; rough part: truncus arteriosus",
      "Both parts: pulmonary veins",
      "Smooth part: right horn of sinus venosus; rough part: primordial common atrium",
      "Smooth part: common atrium; rough part: right horn of sinus venosus"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which pair correctly identifies the internal and external landmarks separating the smooth and rough parts of the right atrium?",
    "c": [
      "Septum intermedium internally; sinus venarum externally",
      "Ostium primum internally; ostium secundum externally",
      "Crista terminalis internally; sulcus terminalis externally",
      "Sulcus terminalis internally; crista terminalis externally"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "The smooth part of the adult left atrium develops mainly through incorporation of which structures?",
    "c": [
      "Pulmonary veins",
      "Common cardinal veins",
      "Vitelline veins",
      "Right horn of sinus venosus"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "According to the supplied notes, when does partitioning of the primordial heart begin and when is it completed?",
    "c": [
      "Begins in the second week and is completed in the third week",
      "Begins in the middle of the fourth week and is completed by the end of the fifth week",
      "Begins at the end of the fifth week and is completed at birth",
      "Begins on day 18 and is completed on day 22"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Two endocardial cushions on the dorsal and ventral walls of the atrioventricular canal grow toward one another and fuse. What structure do they form?",
    "c": [
      "Septum secundum",
      "Septum intermedium",
      "Sinus venarum",
      "Septum primum"
    ]
  }
];
