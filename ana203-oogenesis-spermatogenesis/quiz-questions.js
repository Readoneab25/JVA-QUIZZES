const QUESTIONS = [
  {
    "subject": "Spermatogenesis",
    "q": "A histology slide from a prepubertal testis shows solid sex cords containing large pale germ cells surrounded by supporting cells. Which interpretation best fits this finding?",
    "c": [
      "The cords are mature seminiferous tubules actively releasing sperm",
      "The cords are developing testicular sex cords; the pale cells are germ cells and the surrounding cells are Sertoli cells",
      "The cords are ovarian follicles containing primary oocytes",
      "The cords are Leydig-cell clusters producing follicular fluid"
    ]
  },
  {
    "subject": "Spermatogenesis",
    "q": "What change occurs shortly before puberty that helps convert testicular sex cords into functional seminiferous tubules?",
    "c": [
      "The cords degenerate and are replaced by ovarian tissue",
      "A lumen develops within the cords",
      "The germ cells complete meiosis II",
      "The Sertoli cells become spermatozoa"
    ]
  },
  {
    "subject": "Spermatogenesis",
    "q": "A student says spermatogenesis begins during fetal life because primordial germ cells are already present in the developing testis. Which correction is most accurate?",
    "c": [
      "Spermatogenesis begins before birth, but sperm are stored until puberty",
      "Spermatogenesis begins at puberty, although the precursor germ cells are established earlier",
      "Spermatogenesis begins only after the first ejaculation",
      "Spermatogenesis begins at birth when sex cords acquire a lumen"
    ]
  },
  {
    "subject": "Spermatogenesis",
    "q": "Which sequence correctly traces the main cellular stages of spermatogenesis?",
    "c": [
      "Type B spermatogonium → Type A spermatogonium → spermatid → primary spermatocyte",
      "Primordial germ cell → Type A spermatogonium → Type B spermatogonium → primary spermatocyte → secondary spermatocyte → spermatid",
      "Primordial germ cell → primary oocyte → secondary oocyte → spermatid",
      "Type A spermatogonium → secondary spermatocyte → primary spermatocyte → spermatozoon"
    ]
  },
  {
    "subject": "Spermatogenesis",
    "q": "Why are Type A spermatogonia important for maintaining sperm production over many years?",
    "c": [
      "They are the cells that directly fertilise the oocyte",
      "They act as a stem-cell population that maintains itself while supplying cells for differentiation",
      "They produce the antrum in seminiferous tubules",
      "They prevent meiosis from starting before birth"
    ]
  },
  {
    "subject": "Spermatogenesis",
    "q": "A Type A spermatogonium produces a daughter cell committed to differentiation rather than long-term stem-cell maintenance. Which cell is this?",
    "c": [
      "Type B spermatogonium",
      "Secondary spermatocyte",
      "Spermatid",
      "Sertoli cell"
    ]
  },
  {
    "subject": "Meiosis",
    "q": "A primary spermatocyte is about to begin meiosis I. Which chromosome description is correct for a human primary spermatocyte at this point?",
    "c": [
      "Haploid, 23 single-chromatid chromosomes",
      "Diploid, 46 chromosomes, each consisting of two sister chromatids",
      "Diploid, 92 separate chromosomes",
      "Haploid, 46 chromosomes, each with one chromatid"
    ]
  },
  {
    "subject": "Meiosis",
    "q": "One primary spermatocyte completes meiosis I. What is produced immediately?",
    "c": [
      "Four haploid spermatids",
      "Two secondary spermatocytes, each haploid but with duplicated chromosomes",
      "Two diploid Type A spermatogonia",
      "One ovum and one polar body"
    ]
  },
  {
    "subject": "Meiosis",
    "q": "Why does a secondary spermatocyte have 23 chromosomes but still contain duplicated chromosomes?",
    "c": [
      "It has completed meiosis II but not cytokinesis",
      "It has completed meiosis I, which separates homologous chromosomes but not sister chromatids",
      "It has replicated its DNA twice after meiosis I",
      "It is still diploid"
    ]
  },
  {
    "subject": "Meiosis",
    "q": "Two secondary spermatocytes complete meiosis II. What is the expected outcome from the original primary spermatocyte?",
    "c": [
      "Two diploid spermatozoa",
      "Four haploid spermatids",
      "One haploid ovum and three polar bodies",
      "Four primary spermatocytes"
    ]
  },
  {
    "subject": "Spermiogenesis",
    "q": "A laboratory observes round haploid cells with no specialised sperm head or tail. Which stage are these cells most likely in?",
    "c": [
      "Type B spermatogonia",
      "Primary spermatocytes",
      "Spermatids",
      "Mature spermatozoa"
    ]
  },
  {
    "subject": "Spermiogenesis",
    "q": "A process changes a round spermatid into a streamlined sperm cell without increasing the number of cells. What is the process?",
    "c": [
      "Meiosis I",
      "Spermiogenesis",
      "Mitosis",
      "Oogenesis"
    ]
  },
  {
    "subject": "Spermiogenesis",
    "q": "Which event is part of spermiogenesis rather than meiotic cell division?",
    "c": [
      "Separation of homologous chromosomes",
      "Formation of the acrosome and tail",
      "Reduction from diploid to haploid chromosome number",
      "Production of two secondary spermatocytes"
    ]
  },
  {
    "subject": "Spermiogenesis",
    "q": "A developing sperm cell has a condensed nucleus, an acrosomal cap, a tail and a mitochondria-rich midpiece. Which conclusion is best?",
    "c": [
      "It is undergoing spermiogenesis",
      "It is completing mitosis as a Type A spermatogonium",
      "It is an oogonium entering meiosis",
      "It is a primary spermatocyte in prophase I"
    ]
  },
  {
    "subject": "Spermiogenesis",
    "q": "Which statement correctly distinguishes spermiogenesis from spermatogenesis?",
    "c": [
      "Spermiogenesis includes all germ-cell divisions, while spermatogenesis means tail formation only",
      "Spermiogenesis is the remodelling of spermatids into spermatozoa; it is one part of sperm development",
      "They are two names for meiosis I",
      "Spermiogenesis occurs in the ovary"
    ]
  },
  {
    "subject": "Hormonal regulation",
    "q": "A student is asked to identify the hormone–target-cell relationship that stimulates testosterone production. Which answer is correct?",
    "c": [
      "FSH acts on Leydig cells to release testosterone",
      "LH acts on Leydig cells to stimulate testosterone production",
      "LH acts on granulosa cells to produce follicular fluid",
      "OMI acts on Sertoli cells to release testosterone"
    ]
  },
  {
    "subject": "Hormonal regulation",
    "q": "A man has normal LH secretion but impaired Leydig-cell function. Which effect is most directly expected?",
    "c": [
      "Reduced testosterone production",
      "Failure of follicular antrum formation",
      "Failure of oocyte arrest in prophase I",
      "Increased secretion of OMI"
    ]
  },
  {
    "subject": "Hormonal regulation",
    "q": "Which pairing best describes the principal actions of FSH in the testis?",
    "c": [
      "FSH stimulates Sertoli cells, supporting spermatogenesis and testicular fluid production",
      "FSH stimulates Leydig cells to form the acrosome",
      "FSH causes secondary spermatocytes to become Type A cells",
      "FSH triggers ovulation in the testis"
    ]
  },
  {
    "subject": "Hormonal regulation",
    "q": "A drug blocks androgen receptors in Sertoli cells. Which pathway is most directly disrupted?",
    "c": [
      "LH binding to Leydig cells",
      "Testosterone signalling to Sertoli cells that supports spermatogenesis",
      "Oocyte arrest by follicular-cell OMI",
      "Formation of the ovarian zona pellucida"
    ]
  },
  {
    "subject": "Hormonal regulation",
    "q": "Which sequence correctly represents the hormonal pathway described for male reproductive development?",
    "c": [
      "FSH → Leydig cells → OMI → ovulation",
      "LH → Leydig cells → testosterone → Sertoli cells; FSH also acts on Sertoli cells",
      "LH → Sertoli cells → estrogen → theca interna",
      "Testosterone → pituitary → primordial germ cells"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "What is the defining starting point of oogenesis in humans, in contrast with spermatogenesis?",
    "c": [
      "It begins before birth when oogonia develop in the fetal ovary",
      "It begins at puberty when Type A oogonia appear",
      "It begins after fertilisation",
      "It begins only after the first ovulation"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "Primordial germ cells reach the developing female gonad. What do they differentiate into?",
    "c": [
      "Spermatogonia",
      "Oogonia",
      "Sertoli cells",
      "Leydig cells"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "During fetal ovarian development, oogonia multiply by mitosis. Some then enter meiosis I and become arrested. What are these arrested cells called?",
    "c": [
      "Secondary oocytes",
      "Primary oocytes",
      "Spermatids",
      "Polar bodies"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "A primary oocyte has remained arrested since fetal life. At which stage is the long-lasting arrest normally maintained?",
    "c": [
      "Metaphase of meiosis II",
      "Diplotene stage of prophase I",
      "Anaphase of meiosis I",
      "Telophase of meiosis II"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "Which statement best explains the role of oocyte maturation inhibitor (OMI) in the supplied notes?",
    "c": [
      "It stimulates primary oocytes to complete meiosis I before birth",
      "It helps maintain meiotic arrest of the oocyte through signals from surrounding follicular cells",
      "It converts spermatids into spermatozoa",
      "It causes the ovarian antrum to collapse"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "A primary oocyte is surrounded by a single layer of flattened follicular cells. What is the entire structure called?",
    "c": [
      "Primary follicle",
      "Primordial follicle",
      "Secondary follicle",
      "Corpus luteum"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "The number of ovarian germ cells reaches its peak during fetal development and then declines. Which process explains much of this decline?",
    "c": [
      "Spermiogenesis",
      "Atresia and degeneration of oogonia and oocytes",
      "Repeated ovulation of all follicles",
      "Conversion of oocytes into granulosa cells"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "Which sequence best represents the approximate decline in oocyte numbers given in the notes?",
    "c": [
      "Birth: 7 million → fifth fetal month: 40,000 → puberty: 2 million",
      "Fifth fetal month: about 7 million → birth: about 700,000–2 million → puberty: about 40,000",
      "Puberty: 7 million → birth: 40,000 → adulthood: 2 million",
      "Fifth fetal month: 500 → birth: 7 million → puberty: 700,000"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "A patient asks why only a small fraction of the ovarian follicle pool ever reaches ovulation. Which explanation is most accurate?",
    "c": [
      "Most follicles undergo atresia during development and reproductive life",
      "Every follicle is ovulated during the first menstrual cycle",
      "Follicles are converted into sperm cells",
      "The zona pellucida prevents all follicles from growing"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "At the beginning of a cycle, a group of follicles is recruited, but usually only one becomes dominant and ovulates. What commonly happens to most of the others?",
    "c": [
      "They complete meiosis II",
      "They undergo atresia",
      "They become Type A spermatogonia",
      "They form seminiferous tubules"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "A primordial follicle begins to grow. What is the earliest notable change in its surrounding follicular cells described in the notes?",
    "c": [
      "Cuboidal transformation and proliferation",
      "Formation of a sperm tail",
      "Conversion into Leydig cells",
      "Immediate formation of a large antrum"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "Which combination most strongly identifies a developing primary follicle?",
    "c": [
      "A primary oocyte with proliferating cuboidal granulosa cells and a zona pellucida",
      "A secondary oocyte with a large antrum and no surrounding cells",
      "A spermatozoon surrounded by Sertoli cells",
      "A primary oocyte surrounded only by one layer of flat cells"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "The glycoprotein coat surrounding the growing oocyte is called the:",
    "c": [
      "Antrum",
      "Zona pellucida",
      "Theca externa",
      "Cumulus oophorus"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "Which cells contribute to formation of the zona pellucida according to the notes?",
    "c": [
      "Only theca externa cells",
      "The oocyte and surrounding granulosa cells",
      "Only Leydig cells",
      "Sertoli cells and spermatogonia"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "A follicle has granulosa cells resting on a basement membrane, with surrounding ovarian stromal cells organising outside it. Which outer follicular layer is developing?",
    "c": [
      "Theca folliculi",
      "Acrosome",
      "Perivitelline space",
      "Seminiferous lumen"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "Which follicular layer is associated with steroid-producing cells that provide androgens for conversion to oestrogens by granulosa cells?",
    "c": [
      "Theca interna",
      "Theca externa",
      "Zona pellucida",
      "Cumulus oophorus"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "A histology section shows fluid-filled spaces between granulosa cells that have merged into one cavity. What has formed?",
    "c": [
      "The acrosome",
      "The antrum",
      "The perivitelline space",
      "The lumen of a seminiferous tubule"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "Which feature marks the transition to an antral or secondary follicle in the classification used in the notes?",
    "c": [
      "The first appearance of the zona pellucida alone",
      "The formation of a fluid-filled antrum",
      "The appearance of a sperm tail",
      "The arrest of a primary oocyte in metaphase II"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "The oocyte is displaced toward one side of a growing follicle and remains attached to a mound of granulosa cells. What is this mound called?",
    "c": [
      "Theca interna",
      "Cumulus oophorus",
      "Corpus albicans",
      "Polar body"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "Which statement correctly compares the antral and preovulatory stages in the notes?",
    "c": [
      "The antral stage is the shortest and occurs only after ovulation",
      "The antral stage is relatively prolonged, while the preovulatory phase is a rapid final growth period",
      "Both stages occur before birth only",
      "The preovulatory stage is the same as the primordial stage"
    ]
  },
  {
    "subject": "Ovulation and meiosis",
    "q": "A mature follicle responds to a surge in LH. Which event is a key consequence for the primary oocyte?",
    "c": [
      "It returns to mitosis as an oogonium",
      "It completes meiosis I",
      "It immediately completes meiosis II before ovulation",
      "It becomes a spermatid"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "Why does meiosis I in oogenesis produce daughter cells of unequal size?",
    "c": [
      "The oocyte retains most of the cytoplasm while the polar body receives very little",
      "The polar body retains most of the nutrients for the embryo",
      "The chromosomes are not separated",
      "The granulosa cells divide instead of the oocyte"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "At the end of meiosis I, which products are formed from one primary oocyte?",
    "c": [
      "Two equal-sized secondary oocytes",
      "One secondary oocyte and one first polar body",
      "Four spermatids",
      "One ovum and three spermatozoa"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "Immediately after meiosis I, what is the chromosome state of the secondary oocyte?",
    "c": [
      "Haploid with 23 duplicated chromosomes",
      "Diploid with 46 single-chromatid chromosomes",
      "Haploid with 46 duplicated chromosomes",
      "Diploid with 23 chromosomes"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "Where is the first polar body located in relation to the secondary oocyte, as described in the notes?",
    "c": [
      "Inside the antrum",
      "In the perivitelline space between the zona pellucida and the oocyte cell membrane",
      "Inside the nucleus of the oocyte",
      "Within the theca interna"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "After meiosis I, the secondary oocyte enters meiosis II but pauses. At which stage does it normally remain arrested until fertilisation?",
    "c": [
      "Prophase I",
      "Metaphase II",
      "Anaphase I",
      "Telophase I"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "A secondary oocyte is ovulated while arrested in meiosis II. What event normally triggers completion of meiosis II?",
    "c": [
      "A second LH surge after menopause",
      "Fertilisation",
      "Formation of the zona pellucida",
      "The beginning of puberty"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "Which statement correctly distinguishes the two major meiotic arrests in oogenesis?",
    "c": [
      "The first is in metaphase II before birth; the second is in prophase I after ovulation",
      "The first is in prophase I from fetal life; the second is in metaphase II around ovulation until fertilisation",
      "Both arrests occur in metaphase I",
      "There is only one arrest, in anaphase II"
    ]
  },
  {
    "subject": "Comparison",
    "q": "A student compares male and female gamete production. Which statement is correct?",
    "c": [
      "Both processes begin at puberty and produce four equal gametes",
      "Spermatogenesis begins at puberty and generally produces four spermatids per primary spermatocyte; oogenesis begins before birth and produces one large functional gamete",
      "Oogenesis is continuous from birth while spermatogenesis stops at puberty",
      "Both processes involve equal cytoplasmic division"
    ]
  },
  {
    "subject": "Comparison",
    "q": "Why can one primary spermatocyte produce four spermatids, whereas one primary oocyte produces one large ovum plus polar bodies?",
    "c": [
      "Spermatogenesis uses mitosis only",
      "Oogenesis uses unequal cytoplasmic divisions that preserve most cytoplasm in one cell",
      "Sperm cells have no chromosomes",
      "Oocytes do not undergo meiosis"
    ]
  },
  {
    "subject": "Comparison",
    "q": "A reproductive biology question asks which process is continuous after puberty and which is not continuous throughout female life. Which answer is best?",
    "c": [
      "Oogenesis is continuous; spermatogenesis is cyclic and stops each month",
      "Spermatogenesis is generally continuous after puberty; oogenesis involves long arrests and a finite follicle pool",
      "Both are continuous from fetal life",
      "Neither process involves stem or precursor cells"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "A researcher finds that an ovarian follicle has a large fluid-filled antrum and an oocyte surrounded by cumulus cells. Which stage is most consistent with these observations?",
    "c": [
      "Primordial follicle",
      "Antral/secondary follicle progressing toward preovulatory maturity",
      "Seminiferous tubule",
      "Primary spermatocyte"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "A student states that theca interna directly secretes mature oocytes. Which correction is most appropriate?",
    "c": [
      "Theca interna is a steroid-producing follicular layer; it does not produce oocytes",
      "Theca interna is the same structure as the zona pellucida",
      "Theca interna is a stage of meiosis II",
      "Theca interna forms the sperm acrosome"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "A cell has 23 chromosomes, each still made of two sister chromatids, and has just arisen from meiosis I in the ovary. Which cell is it?",
    "c": [
      "Oogonium",
      "Primary oocyte",
      "Secondary oocyte",
      "Ovum after completion of meiosis II"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "Which sequence best describes the fate of a primary oocyte that is selected for ovulation?",
    "c": [
      "Completes meiosis I → forms secondary oocyte and first polar body → arrests in metaphase II → is ovulated",
      "Completes meiosis II before puberty → forms four equal ova → is ovulated",
      "Becomes an oogonium → divides by mitosis → forms spermatozoa",
      "Forms an antrum → becomes a granulosa cell → enters meiosis I"
    ]
  },
  {
    "subject": "Spermiogenesis",
    "q": "A student is asked to identify a process that changes the shape and internal organisation of a spermatid without another cell division. Which answer is best?",
    "c": [
      "Atresia",
      "Spermiogenesis",
      "Folliculogenesis",
      "Meiosis I"
    ]
  },
  {
    "subject": "Folliculogenesis",
    "q": "Which statement about the zona pellucida is the most accurate at the level of these notes?",
    "c": [
      "It is a glycoprotein coat around the oocyte that sperm must interact with during fertilisation",
      "It is the fluid-filled cavity of the secondary follicle",
      "It is the outer fibrous layer of the theca",
      "It is the space that holds the first polar body"
    ]
  },
  {
    "subject": "Ovulation and meiosis",
    "q": "A mature follicle is exposed to an LH surge, but the oocyte fails to resume meiosis I. Which process has most directly failed?",
    "c": [
      "The normal preovulatory resumption of oocyte meiosis",
      "Formation of sex cords in the fetal testis",
      "Spermiogenesis in Sertoli cells",
      "The mitotic expansion of Type A spermatogonia"
    ]
  },
  {
    "subject": "Oogenesis",
    "q": "Which option best summarises the numerical outcome of oogenesis from one primary oocyte after completion of both meiotic divisions?",
    "c": [
      "Four equal functional ova",
      "One large ovum and polar bodies formed through unequal divisions",
      "Two secondary oocytes, each capable of independent ovulation",
      "Four haploid spermatozoa"
    ]
  },
  {
    "subject": "Embryology",
    "q": "A lecturer describes the period from fertilisation through birth as the focus of a particular field. Which field is being defined?",
    "c": [
      "Histology",
      "Embryology",
      "Physiology",
      "Cytology"
    ]
  },
  {
    "subject": "Developmental biology",
    "q": "Which statement best distinguishes developmental biology from embryology?",
    "c": [
      "Developmental biology is broader and studies how organisms grow and develop; embryology focuses on development from fertilisation to birth",
      "Embryology studies adult organ function, while developmental biology studies only sperm",
      "They are unrelated fields with no shared subject matter",
      "Developmental biology refers only to the formation of gametes"
    ]
  },
  {
    "subject": "Developmental biology",
    "q": "A process explains how cells and tissues become organised into the shapes and structures of organs. What is this process called?",
    "c": [
      "Atresia",
      "Morphogenesis",
      "Spermiogenesis",
      "Fertilisation"
    ]
  },
  {
    "subject": "Embryology",
    "q": "In the early human embryo, which organ is described in the notes as the first functional organ to develop, beginning to beat at approximately day 22?",
    "c": [
      "Liver",
      "Heart",
      "Kidney",
      "Lung"
    ]
  }
];
