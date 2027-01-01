import type { Product } from "./types.ts";

export const natto: Product = {
  slug: "natto",
  code: "LW-01",
  name: "Natto",
  fullName: "Longwave Natto",
  ingredient: "Nattokinase",
  ingredientType: "Enzyme",
  source: "Fermented soybean",
  categories: ["heart-and-circulation"],
  contains: ["Soy"],
  colour: { name: "Long Red", ground: "#F0523A", line: "#C93C27" },
  waves: 4,
  pack: {
    nameSize: 500,
    note: ["Health supplement", "Contains soy.", "On blood thinners?", "Ask your doctor first."],
    hasRenders: true,
  },
  summary: "An enzyme from a Japanese breakfast of fermented soybeans.",
  description: [
    "Natto is soybeans left to ferment until they turn sticky. Nattokinase is the enzyme found in the threads.",
    "Longwave Natto is that one ingredient, with its activity written on the front of the pack.",
  ],

  strength: { value: null, pending: "Strength in FU" },
  format: { value: null, pending: "Format" },
  packSize: { value: null, pending: "Pack size" },
  serving: { value: null, pending: "Serving size" },
  directions: { value: null, pending: "Approved directions" },
  otherIngredients: { value: null, pending: "Full ingredient list" },
  nutrition: { value: null, pending: "Nutrition table" },
  storage: { value: null, pending: "Storage instructions" },
  shelfLife: { value: null, pending: "Shelf life" },
  origin: { value: null, pending: "Country of origin" },
  manufacturer: { value: null, pending: "Manufacturer name and address" },
  licence: { value: null, pending: "FSSAI licence number" },
  pricePaise: { value: null, pending: "Price" },
  subscription: null,
  inStock: true,

  readFirst: "On blood thinners or aspirin, or having surgery? Ask your doctor before you take this. Contains soy.",
  warnings: [
    "Do not take it with blood thinners such as warfarin, heparin or DOACs, or with antiplatelet medicines such as aspirin or clopidogrel, unless your doctor agrees.",
    "Do not take it if you have a bleeding disorder, a past brain bleed, or an active ulcer or stomach bleed.",
    "Do not take it if you are allergic to soy or to natto.",
    "Not for anyone who is pregnant, breastfeeding or under 18.",
    "Having surgery or dental work? Tell the team that you take nattokinase, and ask when to stop.",
    "Stop and get medical help if you notice unusual bruising, bleeding that won’t stop, black stools or a sudden severe headache.",
    "It is not a clot treatment. For a suspected heart attack or stroke, call 112.",
  ],
  safetyQuestions: [
    {
      id: "blood-thinners",
      question: "Do you take a blood thinner, aspirin or another antiplatelet medicine?",
      ifYes: "stop",
      message: "We can’t sell you Natto with this answer. Nattokinase may add to the effect of these medicines. Please speak to your doctor.",
    },
    {
      id: "bleeding",
      question: "Do you have a bleeding disorder, an active ulcer, or a past brain bleed?",
      ifYes: "stop",
      message: "We can’t sell you Natto with this answer. It may raise the risk of bleeding.",
    },
    {
      id: "soy",
      question: "Are you allergic to soy or natto?",
      ifYes: "stop",
      message: "Natto is made from soybeans, so it isn’t suitable for you.",
    },
    {
      id: "pregnant",
      question: "Are you pregnant, breastfeeding or under 18?",
      ifYes: "stop",
      message: "Natto isn’t suitable for you right now.",
    },
    {
      id: "surgery",
      question: "Do you have surgery or dental work planned?",
      ifYes: "ask",
      message: "Tell your surgeon or dentist about nattokinase before you start, and follow their advice.",
    },
  ],

  chapters: [
    {
      id: "what-is-natto",
      nav: "Natto",
      title: "Breakfast, with strings attached",
      body: [
        "Natto is a traditional Japanese food. Cooked soybeans are fermented with a bacterium called Bacillus subtilis until they grow a coat of fine, sticky threads.",
        "People eat it over rice, usually in the morning. It smells strong, and many people never get used to it.",
      ],
      figure: "natto-threads",
      tone: "ground",
    },
    {
      id: "what-is-nattokinase",
      nav: "Nattokinase",
      title: "The enzyme in the threads",
      body: [
        "Nattokinase is a protein of 275 amino acids that the bacterium makes as natto ferments. It was first described in 1987.",
        "It is an enzyme, which means it does a job on other molecules. In the laboratory, it cuts fibrin, the mesh of protein that holds a blood clot together.",
      ],
      figure: "fibrin",
      tone: "salt",
      sources: ["chen-2022"],
    },
    {
      id: "understanding-fu",
      nav: "What FU means",
      title: "FU counts work, not weight",
      body: [
        "FU stands for fibrinolytic unit. It measures how quickly an enzyme breaks down fibrin in a standard test.",
        "Milligrams can’t tell you that. Two powders can weigh the same and do very different amounts of work, so the number to look for on a nattokinase pack is FU.",
      ],
      figure: "fu-field",
      tone: "night",
    },
  ],
  evidence: {
    headline: "Some human trials. Mixed results.",
    known: [
      "Nattokinase cuts fibrin in laboratory tests.",
      "It comes from a food that people in Japan have eaten for generations.",
      "It may raise the risk of bleeding when it is taken with blood thinners or aspirin.",
    ],
    studied: [
      "Blood pressure. A pooled analysis of six trials found a small average drop compared with placebo. The longest trial found no effect.",
      "Artery walls. A three-year placebo-controlled trial at 2,000 FU a day found no difference.",
      "Cholesterol. Results conflict, and some controlled trials moved the wrong way.",
    ],
    open: [
      "Whether it lowers anyone’s risk of heart disease. No trial has shown this.",
      "What the right daily amount is, and whether higher amounts do more.",
      "What this finished product does. It has not been tested in a clinical trial.",
    ],
    studies: ["li-2023", "hodis-2021", "kim-2008", "chen-2022", "chang-2008"],
  },
  faqs: [
    {
      q: "Is this the same as eating natto?",
      a: "No. Natto is a whole food with fibre, protein and vitamin K. This is one enzyme from it, in a measured amount.",
    },
    {
      q: "Will I feel anything?",
      a: "Probably not. Nothing in the research suggests you would notice a change from one day to the next.",
    },
    {
      q: "Can it replace my medicine?",
      a: "No. Never stop or change a prescribed medicine for a supplement. Speak to your doctor first.",
    },
    {
      q: "Can I take it with blood thinners?",
      a: "Not unless your doctor agrees. Nattokinase may add to the effect of blood thinners and aspirin, and bleeding has been reported.",
    },
    {
      q: "Is it vegetarian?",
      a: "Nattokinase comes from soybeans and bacteria. We’ll confirm the full ingredient list, and the vegetarian mark, before the first pack goes on sale.",
    },
    {
      q: "Do I have to buy it with another product?",
      a: "No. Every Longwave product is sold on its own.",
    },
  ],
};
