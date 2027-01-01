export type Study = {
  id: string;
  ingredient: string;
  short: string;
  authors: string;
  title: string;
  journal: string;
  year: number;
  url: string;
  /** What kind of evidence this is, in plain words. */
  kind: string;
  /** 1 weakest to 4 strongest, for the kind of question a supplement buyer asks. */
  weight: 1 | 2 | 3 | 4;
  people: string;
  found: string;
  limits: string;
};

export const WEIGHTS: Record<Study["weight"], { name: string; meaning: string }> = {
  1: { name: "Background", meaning: "Describes the ingredient or a single case. It can’t show that something works." },
  2: { name: "Early", meaning: "Human data with no placebo comparison, or with a design that leaves big questions open." },
  3: { name: "Controlled trial", meaning: "People were assigned at random to the ingredient or a placebo." },
  4: { name: "Pooled trials", meaning: "Several controlled trials, combined and checked together." },
};

/** Every figure here was checked against the paper’s abstract or full text in January 2027. */
export const studies: Study[] = [
  {
    id: "li-2023",
    ingredient: "nattokinase",
    short: "Li, 2023",
    authors: "Li X, Long J, Gao Q, et al.",
    title: "Nattokinase supplementation and cardiovascular risk factors: a systematic review and meta-analysis of randomized controlled trials",
    journal: "Reviews in Cardiovascular Medicine",
    year: 2023,
    url: "https://doi.org/10.31083/j.rcm2408234",
    kind: "Pooled analysis of 6 trials",
    weight: 4,
    people: "546 people",
    found: "Average blood pressure was lower than with placebo, by 3.45 points on the top number and 2.32 on the bottom.",
    limits: "The trials were small. At relatively low total amounts, cholesterol moved the wrong way, and blood sugar rose slightly.",
  },
  {
    id: "hodis-2021",
    ingredient: "nattokinase",
    short: "Hodis, 2021",
    authors: "Hodis HN, Mack WJ, Meiselman HJ, et al.",
    title: "Nattokinase atherothrombotic prevention study: a randomized controlled trial",
    journal: "Clinical Hemorheology and Microcirculation",
    year: 2021,
    url: "https://doi.org/10.3233/CH-211147",
    kind: "Placebo-controlled trial, median 3 years",
    weight: 3,
    people: "265 people",
    found: "No difference from placebo in artery wall thickness, artery stiffness or blood pressure.",
    limits: "It tested 2,000 FU a day in healthy people at low risk. It says nothing about other amounts.",
  },
  {
    id: "kim-2008",
    ingredient: "nattokinase",
    short: "Kim, 2008",
    authors: "Kim JY, Gum SN, Paik JK, et al.",
    title: "Effects of nattokinase on blood pressure: a randomized, controlled trial",
    journal: "Hypertension Research",
    year: 2008,
    url: "https://doi.org/10.1291/hypres.31.1583",
    kind: "Placebo-controlled trial, 8 weeks",
    weight: 3,
    people: "86 people",
    found: "With 2,000 FU a day, the top blood pressure number fell 5.55 points more than with placebo.",
    limits: "Small and short. The true figure could be anywhere from about 0.6 to 10.5 points, and only 73 people finished.",
  },
  {
    id: "chen-2022",
    ingredient: "nattokinase",
    short: "Chen, 2022",
    authors: "Chen H, Chen J, Zhang F, et al.",
    title: "Effective management of atherosclerosis progress and hyperlipidemia with nattokinase: a clinical study with 1,062 participants",
    journal: "Frontiers in Cardiovascular Medicine",
    year: 2022,
    url: "https://doi.org/10.3389/fcvm.2022.964977",
    kind: "Look back at existing records, 12 months",
    weight: 2,
    people: "1,062 people",
    found: "Reported changes in artery and cholesterol measurements at 10,800 FU a day, and none at 3,600 FU.",
    limits: "It looked back at records and wasn’t a placebo-controlled trial. Five authors worked for the company that made the tablets. We make no claim from it.",
  },
  {
    id: "chang-2008",
    ingredient: "nattokinase",
    short: "Chang, 2008",
    authors: "Chang YY, Liu JS, Lai SL, et al.",
    title: "Cerebellar hemorrhage provoked by combined use of nattokinase and aspirin in a patient with cerebral microbleeds",
    journal: "Internal Medicine",
    year: 2008,
    url: "https://www.jstage.jst.go.jp/article/internalmedicine/47/5/47_5_467/_article",
    kind: "Report of one patient",
    weight: 1,
    people: "1 person",
    found: "A person taking aspirin had a brain bleed after seven days of nattokinase.",
    limits: "One case can’t prove a cause. It is still a good reason to keep nattokinase away from blood thinners and aspirin.",
  },
  {
    id: "berthon-2022",
    ingredient: "lactoferrin",
    short: "Berthon, 2022",
    authors: "Berthon BS, Williams LM, Williams EJ, Wood LG",
    title: "Effect of lactoferrin supplementation on inflammation, immune function, and prevention of respiratory tract infections in humans: a systematic review and meta-analysis",
    journal: "Advances in Nutrition",
    year: 2022,
    url: "https://doi.org/10.1093/advances/nmac047",
    kind: "Review of 25 human studies",
    weight: 4,
    people: "Adults and children",
    found: "Odds of a respiratory infection were 22% lower in infants and children. In adults there was no difference.",
    limits: "The studies used different amounts and products. Much of the evidence in children comes from infant formula.",
  },
  {
    id: "ali-2021",
    ingredient: "lactoferrin",
    short: "Ali, 2021",
    authors: "Ali AS, Hasan SS, Kow CS, Merchant HA",
    title: "Lactoferrin reduces the risk of respiratory tract infections: a meta-analysis of randomized controlled trials",
    journal: "Clinical Nutrition ESPEN",
    year: 2021,
    url: "https://doi.org/10.1016/j.clnesp.2021.08.019",
    kind: "Pooled analysis of 6 trials",
    weight: 4,
    people: "1,015 people",
    found: "Odds of a respiratory infection were 43% lower with lactoferrin than without it.",
    limits: "The authors rated some of the trials at high risk of bias. It can’t be read as a result for healthy adults.",
  },
  {
    id: "kowalczyk-2022",
    ingredient: "lactoferrin",
    short: "Kowalczyk, 2022",
    authors: "Kowalczyk P, Kaczyńska K, Kleczkowska P, et al.",
    title: "The lactoferrin phenomenon: a miracle molecule",
    journal: "Molecules",
    year: 2022,
    url: "https://doi.org/10.3390/molecules27092941",
    kind: "Narrative review",
    weight: 1,
    people: "Not a trial",
    found: "Brings together what is known about lactoferrin’s structure, where it is found and how it behaves.",
    limits: "Most of the effects it describes were seen in cells or animals. The title is the authors’ enthusiasm, not a finding.",
  },
  {
    id: "ianiro-2023",
    ingredient: "lactoferrin",
    short: "Ianiro, 2023",
    authors: "Ianiro G, Niro A, Rosa L, et al.",
    title: "To boost or to reset: the role of lactoferrin in energy metabolism",
    journal: "International Journal of Molecular Sciences",
    year: 2023,
    url: "https://doi.org/10.3390/ijms242115925",
    kind: "Narrative review",
    weight: 1,
    people: "Not a trial",
    found: "Describes the 689 amino acids of cow’s lactoferrin, its two lobes and the cleft in each that holds iron.",
    limits: "It explains the molecule. It doesn’t test a supplement.",
  },
  {
    id: "ashraf-2023",
    ingredient: "lactoferrin",
    short: "Ashraf, 2023",
    authors: "Ashraf MF, Zubair D, Bashir MN, et al.",
    title: "Nutraceutical and health-promoting potential of lactoferrin, an iron-binding protein in human and animal: current knowledge",
    journal: "Biological Trace Element Research",
    year: 2023,
    url: "https://doi.org/10.1007/s12011-023-03658-4",
    kind: "Narrative review",
    weight: 1,
    people: "Not a trial",
    found: "Gives the 1939 discovery, and the amounts of lactoferrin in colostrum and milk.",
    limits: "Its own figures for colostrum vary from section to section. It doesn’t test a supplement.",
  },
];

export const getStudy = (id: string) => studies.find((s) => s.id === id);
export const studiesFor = (ids: string[]) => ids.map((i) => getStudy(i)).filter((s): s is Study => !!s);

export type Ingredient = { slug: string; name: string; product: string; line: string };
export const ingredients: Ingredient[] = [
  { slug: "nattokinase", name: "Nattokinase", product: "natto", line: "An enzyme from fermented soybeans. Tested in people, with mixed results." },
  { slug: "lactoferrin", name: "Lactoferrin", product: "lactoferrin", line: "A milk protein that holds iron. Well described, less certain in adults." },
];
