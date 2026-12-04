const QUESTIONS = [
  {
    "subject": "Heart Development",
    "q": "After head folding, where do the developing heart tubes lie relative to the pericardial sac?",
    "c": [
      "Within the yolk sac",
      "On the ventral aspect of the embryo and dorsal to the pericardial sac",
      "Inside the neural tube",
      "Caudal to the cloacal membrane"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "After head folding, which structure lies ventral to the heart tube?",
    "c": [
      "Dorsal aorta",
      "Neural tube",
      "Somites",
      "Pericardial cavity"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "What is the main effect of lateral folding on the paired heart tubes?",
    "c": [
      "It shifts them into the neural canal",
      "It forms the atrial septum",
      "It moves them farther apart",
      "It brings them toward the embryonic midline"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which statement distinguishes head folding from lateral folding?",
    "c": [
      "Lateral folding moves the heart cranially",
      "Head folding forms valves; lateral folding forms septa",
      "Both folds only lengthen the tube",
      "Head folding repositions the heart ventrally; lateral folding brings the tubes together"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "The primitive heart tube is enclosed by which developing structure?",
    "c": [
      "Peritoneal cavity",
      "Amniotic cavity",
      "Pleural cavity",
      "Pericardial sac"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which end of the primitive heart tube receives venous blood?",
    "c": [
      "Cranial end, at the truncus arteriosus",
      "Cranial end, at the bulbus cordis",
      "Middle, at the common ventricle",
      "Caudal end, at the sinus venosus"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "A heart tube has five dilatations separated by four constrictions. How many dilatations are present?",
    "c": [
      "Six",
      "Four",
      "Seven",
      "Five"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which pair grows rapidly and contributes directly to the bulboventricular loop?",
    "c": [
      "Common atrium and sinus venosus",
      "Common atrium and truncus arteriosus",
      "Sinus venosus and truncus arteriosus",
      "Common ventricle and bulbus cordis"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "What does bulboventricular loop describe?",
    "c": [
      "Partition between the atria",
      "Fusion of the two angioblastic cords",
      "Incorporation of pulmonary veins",
      "The U-shaped bend caused by rapid growth of bulbus cordis and common ventricle"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "What follows the initial U-shaped configuration during further looping?",
    "c": [
      "The tube immediately divides into four chambers",
      "The sinus venosus disappears",
      "The tube straightens permanently",
      "Further folding produces an S-shaped configuration"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which veins unite to form a common cardinal vein?",
    "c": [
      "Umbilical arteries and cardinal veins",
      "Pulmonary and vitelline veins",
      "Anterior and posterior cardinal veins",
      "Vitelline and umbilical veins"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "The anterior cardinal veins primarily drain which fetal region?",
    "c": [
      "Head",
      "Placenta",
      "Developing lungs",
      "Yolk sac"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "The posterior cardinal veins primarily drain which region in the notes?",
    "c": [
      "Developing lungs only",
      "Fetal body",
      "Placenta only",
      "Yolk sac only"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which source is correctly matched to an embryonic vein?",
    "c": [
      "Common cardinal vein — placenta",
      "Vitelline vein — yolk sac",
      "Pulmonary vein — yolk sac",
      "Umbilical vein — fetal head"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which adult venous systems receive contributions from vitelline veins according to the notes?",
    "c": [
      "Portal venous system and part of inferior vena cava",
      "Umbilical ligament and ductus arteriosus",
      "Superior vena cava and aortic arch",
      "Coronary sinus and pulmonary veins"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which fetal vessel carries oxygenated blood from placenta toward fetus?",
    "c": [
      "Common cardinal vein",
      "Dorsal aorta",
      "Umbilical vein",
      "Umbilical artery"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "What is the adult remnant of the umbilical vein?",
    "c": [
      "Ligamentum teres of the liver",
      "Ligamentum venosum",
      "Median umbilical ligament",
      "Ligamentum arteriosum"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which fetal vessel carries deoxygenated blood from fetus toward placenta?",
    "c": [
      "Pulmonary vein",
      "Vitelline vein",
      "Umbilical artery",
      "Umbilical vein"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which sequence follows blood leaving the primitive heart toward systemic arterial pathway?",
    "c": [
      "Coronary sinus → aortic arches → umbilical vein",
      "Aortic sac → aortic arches → dorsal aorta",
      "Sinus venosus → aortic sac → portal vein",
      "Dorsal aorta → aortic sac → aortic arches"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which statement about sinus venosus horns is correct?",
    "c": [
      "The right horn enlarges while the left horn becomes relatively reduced",
      "The left horn enlarges to form sinus venarum",
      "Both horns disappear without adult contribution",
      "Both horns become pulmonary trunk"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which adult structure is associated with the left horn and body of sinus venosus?",
    "c": [
      "Pulmonary trunk",
      "Coronary sinus",
      "Sinus venarum",
      "Crista terminalis"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which vessel remnant develops from the left common cardinal vein?",
    "c": [
      "Oblique vein of left atrium (vein of Marshall)",
      "Ligamentum teres",
      "Pulmonary trunk",
      "Superior vena cava"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Where does the coronary sinus drain?",
    "c": [
      "Aorta",
      "Left atrium",
      "Right atrium",
      "Pulmonary trunk"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which structures open into the smooth posterior part of right atrium?",
    "c": [
      "Pulmonary veins, aorta and pulmonary trunk",
      "SVC, IVC and coronary sinus",
      "Aortic arch, umbilical vein and portal vein",
      "Two pulmonary veins and coronary sinus"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "What gives the anterior right atrium its rough appearance?",
    "c": [
      "Trabeculae carneae of ventricle",
      "Endocardial cushions",
      "Pectinate muscles",
      "Semilunar valves"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which embryonic region contributes to rough parts of both atria?",
    "c": [
      "Truncus arteriosus",
      "Primordial common atrium",
      "Sinus venosus",
      "Pulmonary veins"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "What forms the smooth part of the left atrium?",
    "c": [
      "Right horn of sinus venosus",
      "Common ventricle",
      "Incorporated pulmonary veins",
      "Left horn of sinus venosus"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which boundary is internal and which is external between smooth and rough right atrium?",
    "c": [
      "Crista terminalis internally; sulcus terminalis externally",
      "Septum intermedium internally; sinus venarum externally",
      "Sulcus terminalis internally; crista terminalis externally",
      "Septum primum internally; secundum externally"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which comparison of smooth atrial regions is correct?",
    "c": [
      "Both smooth parts derive from sinus venosus",
      "Right smooth part derives from sinus venosus; left smooth part from pulmonary veins",
      "Both smooth parts derive from pulmonary veins",
      "Right smooth part derives from common atrium; left from truncus"
    ]
  },
  {
    "subject": "Heart Development",
    "q": "Which statement best describes adult right atrium's embryonic contributions?",
    "c": [
      "Smooth posterior part from right horn of sinus venosus; rough anterior part from common atrium",
      "Smooth part from common atrium; rough part from sinus venosus",
      "Both smooth and rough parts from pulmonary veins",
      "Entire atrium from bulbus cordis"
    ]
  }
];
