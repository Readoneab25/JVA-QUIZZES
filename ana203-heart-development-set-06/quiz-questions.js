const QUESTIONS = [
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "A specimen shows complete absence of both septum primum and septum secundum. What atrial arrangement results?",
    "c": [
      "A normal-sized foramen ovale",
      "An isolated membranous VSD",
      "A single common atrium without a normal interatrial septum",
      "A divided atrium with a small ostium secundum"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "What is the defining anatomical feature of common atrium?",
    "c": [
      "Absence of the interatrial septum, leaving one common atrial chamber",
      "Failure of the aorticopulmonary septum alone",
      "An opening limited to the membranous IV septum",
      "Persistence of the coronary sinus"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which developmental failure best explains common atrium in the supplied notes?",
    "c": [
      "Excessive growth of septum secundum only",
      "Failure of muscular IV septum growth",
      "Failure of right sinus horn incorporation",
      "Absence of both septum primum and septum secundum"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "A patient has a true opening in the atrial septum due to deficient septum secundum development. Which defect is most likely?",
    "c": [
      "Patent foramen ovale",
      "Secundum atrial septal defect",
      "Membranous ventricular septal defect",
      "Persistent truncus arteriosus"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which two developmental mechanisms are associated with secundum ASD in the notes?",
    "c": [
      "Failure of septum intermedium formation or failure of sinus venosus",
      "Failure of muscular IV septum or aortic vestibule",
      "Poor septum secundum growth or excessive resorption of septum primum",
      "Failure of pulmonary veins or umbilical veins"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Why does a significant ASD usually produce a left-to-right shunt after birth?",
    "c": [
      "Left atrial pressure is normally higher than right atrial pressure",
      "Right atrial pressure is always higher after birth",
      "Pulmonary artery pressure is lower than aortic pressure",
      "The foramen ovale flap opens only toward the right atrium"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "A patient with a significant ASD develops increased pulmonary blood flow. Which direction is the blood crossing the atrial defect?",
    "c": [
      "Right atrium to left atrium",
      "Right ventricle to left ventricle",
      "Aorta to pulmonary trunk",
      "Left atrium to right atrium"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which consequence can follow a substantial left-to-right atrial shunt over time?",
    "c": [
      "Reduced blood flow through the lungs",
      "Increased pulmonary blood flow and right-sided cardiac volume load",
      "Complete separation of systemic and pulmonary circuits",
      "Immediate closure of the foramen ovale"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which symptoms are listed in the supplied notes as possible features of secundum ASD?",
    "c": [
      "Jaundice and haematuria",
      "Severe abdominal pain and vomiting",
      "Dyspnoea and recurrent respiratory infections",
      "Loss of hearing and visual acuity"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which chamber may develop hypertrophy in a significant secundum ASD due to increased right-sided volume load?",
    "c": [
      "Right ventricle",
      "Left ventricle only",
      "Left atrium only",
      "Coronary sinus"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Excessive resorption of which septal tissue can enlarge the ostium secundum and produce a significant ASD?",
    "c": [
      "Septum secundum",
      "Muscular interventricular septum",
      "Aorticopulmonary septum",
      "Septum primum"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which statement best distinguishes patent foramen ovale from secundum ASD?",
    "c": [
      "PFO is a VSD, whereas secundum ASD is an arterial defect",
      "PFO is failure of the overlapping septa to fuse, whereas secundum ASD is a true deficiency in septal tissue",
      "PFO always causes a large permanent left-to-right shunt",
      "Secundum ASD is simply another name for a normal foramen ovale"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "In PFO, what is the key anatomical reason the passage can remain potentially open?",
    "c": [
      "The muscular IV septum fails to grow",
      "The pulmonary trunk remains undivided",
      "Septum primum and septum secundum do not fuse permanently",
      "The right horn of sinus venosus is absent"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which pressure change can transiently open a PFO and permit right-to-left passage?",
    "c": [
      "A rise in right atrial pressure above left atrial pressure",
      "A rise in left atrial pressure above right atrial pressure",
      "A fall in right atrial pressure to zero",
      "A permanent rise in pulmonary venous oxygen content"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which clinical concept is associated with a transient right-to-left passage through a PFO?",
    "c": [
      "Aortic coarctation",
      "Pulmonary valve atresia",
      "Coronary artery calcification",
      "Paradoxical embolism"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "A defect consists of absence of the membranous portion of the interventricular septum. Which eponym is given in the supplied notes?",
    "c": [
      "Fallot's tetralogy",
      "Roger's disease",
      "Eisenmenger syndrome",
      "Persistent truncus"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Roger's disease is classified as which type of congenital defect in the notes?",
    "c": [
      "Secundum atrial septal defect",
      "Patent foramen ovale",
      "Membranous ventricular septal defect",
      "Transposition of great arteries"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Why is the membranous region a frequent site of ventricular septal defect?",
    "c": [
      "Several embryonic tissue components must unite to form it",
      "It is the thickest part of the ventricular wall",
      "It develops from the sinus venosus alone",
      "It is not involved in ventricular septation"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which other cardiac condition is specifically mentioned in the notes as sometimes accompanying Roger's disease?",
    "c": [
      "Patent foramen ovale",
      "Common atrium",
      "Isolated secundum ASD",
      "Tetralogy of Fallot"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which combination correctly identifies all four components of Tetralogy of Fallot?",
    "c": [
      "ASD, aortic stenosis, left ventricular hypertrophy and patent ductus arteriosus",
      "VSD, pulmonary stenosis, overriding aorta and right ventricular hypertrophy",
      "Persistent truncus, mitral stenosis, left ventricular hypertrophy and coarctation",
      "PFO, common atrium, pulmonary stenosis and left ventricular hypertrophy"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which component of Tetralogy of Fallot is the main obstruction to blood flow from the right ventricle to the lungs?",
    "c": [
      "Overriding aorta",
      "VSD",
      "Pulmonary stenosis",
      "Right ventricular hypertrophy"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "In Tetralogy of Fallot, why does the right ventricle become hypertrophied?",
    "c": [
      "It pumps against increased resistance from the narrowed pulmonary outflow",
      "It receives no blood from the right atrium",
      "It pumps into the left atrium through the foramen ovale",
      "It is exposed to lower-than-normal pressure"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "What is the anatomical meaning of an overriding aorta in Tetralogy of Fallot?",
    "c": [
      "The aorta arises only from the right atrium",
      "The aorta is connected directly to the pulmonary veins",
      "The aorta lies below the muscular IV septum",
      "The aorta is positioned over the VSD and receives blood from both ventricles"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which pathway explains systemic delivery of relatively deoxygenated blood in Tetralogy of Fallot?",
    "c": [
      "Left ventricle → pulmonary trunk → systemic circulation",
      "Right ventricle → VSD → overriding aorta → systemic circulation",
      "Right atrium → coronary sinus → aorta",
      "Pulmonary veins → right ventricle → aorta"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which feature of Tetralogy of Fallot most directly accounts for the term cyanotic?",
    "c": [
      "The left atrium receives excess oxygenated blood",
      "The coronary sinus empties into the left atrium",
      "Deoxygenated blood can enter the systemic circulation",
      "The pulmonary veins become oxygen-free"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which embryological process is central to transposition of the great arteries in the supplied notes?",
    "c": [
      "Abnormal rotation or non-spiralling course of the aorticopulmonary septum",
      "Failure of septum primum to fuse with AV cushions",
      "Failure of right sinus horn incorporation",
      "Failure of muscular IV septum formation alone"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "In transposition of the great arteries, which vessel arises from the right ventricle?",
    "c": [
      "Pulmonary trunk",
      "Superior vena cava",
      "Pulmonary veins",
      "Aorta"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "In transposition of the great arteries, which vessel arises from the left ventricle?",
    "c": [
      "Aorta",
      "Pulmonary artery",
      "Inferior vena cava",
      "Coronary sinus"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Why is communication between the two circulations important in a newborn with complete TGA?",
    "c": [
      "It causes the aorticopulmonary septum to rotate normally",
      "It immediately corrects the ventricular connections",
      "A mixing site such as an ASD or VSD can allow some oxygenated and deoxygenated blood to mix",
      "It closes the ductus venosus"
    ]
  },
  {
    "subject": "Congenital Heart Defects & Clinical Correlations",
    "q": "Which finding best distinguishes persistent truncus arteriosus from transposition of the great arteries?",
    "c": [
      "Persistent truncus has one undivided common arterial trunk, whereas TGA has two great arteries connected to the wrong ventricles",
      "Persistent truncus has two normally connected arteries, whereas TGA has one common trunk",
      "Both conditions have a normal spiral septum and normal vessel connections",
      "TGA is caused by absence of septum primum only"
    ]
  }
];
