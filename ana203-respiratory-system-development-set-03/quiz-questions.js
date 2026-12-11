const QUESTIONS = [
  {
    "q": "Esophageal atresia and tracheoesophageal fistulas are associated with abnormal:",
    "c": [
      "Partitioning by the tracheoesophageal septum",
      "Formation of the pleural cavity",
      "Development of the laryngeal cartilages only",
      "Formation of the terminal sacs"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "The notes state that esophageal atresia with or without fistula occurs in approximately:",
    "c": [
      "1 in 300 births",
      "1 in 3,000 births",
      "1 in 30,000 births",
      "1 in 300,000 births"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "In approximately 90% of presentations described, the:",
    "c": [
      "Upper and lower oesophagus both connect normally",
      "Upper oesophagus forms a fistula to the lung",
      "Upper oesophagus ends in a blind pouch and lower segment forms a fistula with the trachea",
      "Entire oesophagus is absent"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "The notes describe approximately 4% of presentations as:",
    "c": [
      "Only blind-ending trachea",
      "Only lung agenesis",
      "Only congenital lung cysts",
      "Isolated and H-type fistulas"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "The notes assign approximately what proportion to other defects?",
    "c": [
      "1%",
      "4%",
      "10%",
      "33%"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "A tracheoesophageal fistula may prevent normal swallowing of:",
    "c": [
      "Surfactant",
      "Amniotic fluid",
      "Maternal blood",
      "Pleural fluid"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Failure of amniotic fluid to pass normally to the stomach and intestine may lead to:",
    "c": [
      "Oligohydramnios",
      "Agenesis of one lung",
      "Polyhydramnios",
      "Syndactyly"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "At birth, gastric or amniotic fluid may enter the trachea through a fistula and cause:",
    "c": [
      "Anencephaly",
      "Placenta praevia",
      "Spina bifida",
      "Pneumonia"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "The notes state that associated birth defects, including cardiac abnormalities, occur in approximately:",
    "c": [
      "33% of cases",
      "3% of cases",
      "10% of cases",
      "90% of cases"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Respiratory distress syndrome (RDS) is associated with insufficient:",
    "c": [
      "Mucus",
      "Surfactant",
      "Cartilage",
      "Pleural fluid"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Surfactant is important because it reduces:",
    "c": [
      "Bronchial branching",
      "Laryngeal slit formation",
      "Air-water surface tension",
      "Tracheoesophageal ridge fusion"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "When surface tension becomes high in RDS, alveoli tend to:",
    "c": [
      "Expand permanently",
      "Form extra lobes",
      "Become pleural cavities",
      "Collapse upon expiration"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Collapsed alveoli in RDS contain fluid with high protein content, forming:",
    "c": [
      "Hyaline membranes",
      "Bronchial buds",
      "Pleural folds",
      "Laryngeal recesses"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "The notes describe hyaline membranes as being derived from the:",
    "c": [
      "Tracheoesophageal septum",
      "Surfactant layer",
      "Pleural mesoderm",
      "Bronchial cartilage"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "RDS is described in the notes as a common cause of death in premature infants, accounting for approximately:",
    "c": [
      "2% of deaths",
      "5% of deaths",
      "20% of deaths",
      "50% of deaths"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "The treatments listed in the notes for RDS are:",
    "c": [
      "Antibiotics and bronchodilators only",
      "Oxygen alone",
      "Surgical closure of the oesophagus",
      "Artificial surfactant and glucocorticoids"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Glucocorticoids are included in the notes' treatment because they:",
    "c": [
      "Stimulate surfactant production",
      "Create additional bronchial buds",
      "Form the pleural cavity",
      "Close the tracheoesophageal septum"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Which anomaly is specifically listed as a possible respiratory developmental defect?",
    "c": [
      "Extra kidney",
      "Blind-ending trachea",
      "Cleft hand",
      "Absent thyroid"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Agenesis of one lung means:",
    "c": [
      "Presence of extra lung lobes",
      "Abnormal vocal cords",
      "Absence of one lung",
      "Fluid in the pleural cavity"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Abnormal divisions of the bronchial tree may result in:",
    "c": [
      "Hyaline membranes",
      "Oesophageal atresia",
      "Laryngeal occlusion",
      "Supernumerary lobules"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Ectopic lung lobes may form from:",
    "c": [
      "Additional respiratory buds of the foregut developing independently of the main system",
      "The amniotic membrane",
      "The pleuroperitoneal folds",
      "The tracheoesophageal septum alone"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Congenital lung cysts are associated with dilatation of:",
    "c": [
      "The laryngeal cartilages",
      "Terminal or bronchial regions",
      "The pleural cavity only",
      "The oesophageal lumen"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "The notes describe the appearance of some congenital lung cysts as:",
    "c": [
      "A smooth solid lung",
      "A normal bronchial tree",
      "Honeycomb appearance or single cysts",
      "A T-shaped laryngeal slit"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Congenital lung cysts may drain poorly and lead to:",
    "c": [
      "Polyhydramnios",
      "Cardiac septal defects",
      "Anencephaly",
      "Chronic infections"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Which structure's abnormal partitioning is directly associated with esophageal atresia and TEFs?",
    "c": [
      "Tracheoesophageal septum",
      "Pleuroperitoneal folds",
      "Laryngeal recesses",
      "Alveolar ducts"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "A newborn with a blind-ending upper oesophagus and a lower segment connected to the trachea matches which presentation described in the notes?",
    "c": [
      "The 4% isolated/H-type group",
      "The approximately 90% presentation",
      "The 1% other-defect group",
      "A congenital lung cyst"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Which complication is linked in the notes to fluid entering the trachea through a fistula?",
    "c": [
      "Polyhydramnios only",
      "Surfactant deficiency",
      "Pneumonia",
      "Supernumerary lobules"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Which pairing is correct according to the notes?",
    "c": [
      "RDS—excess surfactant",
      "TEF—failure of pleural separation",
      "Lung agenesis—extra respiratory buds",
      "RDS—insufficient surfactant"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Which pairing is correct?",
    "c": [
      "Ectopic lung lobe—additional independent respiratory bud",
      "Blind-ending trachea—failure of surfactant",
      "Congenital cyst—failure of neural tube closure",
      "TEF—abnormal digital ridge separation"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  },
  {
    "q": "Which set contains only respiratory anomalies listed in the notes?",
    "c": [
      "Spina bifida, syndactyly and anencephaly",
      "Blind-ending trachea, lung agenesis and congenital lung cysts",
      "Placenta praevia, TEF and omphalocele",
      "Otic pits, lens placodes and lung agenesis"
    ],
    "subject": "Respiratory Embryology: Clinical Correlates and Anomalies"
  }
];
