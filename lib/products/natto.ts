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
  contains: ["Soy", "Oats"],
  colour: { name: "Long Red", ground: "#F0523A", line: "#C93C27", stage: "#DAD8D3" },
  waves: 4,
  pack: {
    nameSize: 500,
    note: ["Health supplement", "Contains soy, oats.", "On blood thinners?", "Ask your doctor first."],
    hasRenders: true,
  },
  summary: "An enzyme from a Japanese breakfast of fermented soybeans.",
  description: [
    "Natto is soybeans left to ferment until they turn sticky. Nattokinase is the enzyme found in the threads.",
    "Each sachet of Longwave Natto holds 10,000 FU of nattokinase with oat fibre, in Real Cocoa or Natural Orange. You stir it into a glass of water.",
  ],

  strength: { value: "10,000 FU per sachet", pending: "Strength in FU" },
  format: { value: "Sachet", pending: "Format" },
  packs: [
    { id: "30", label: "30 sachets", lasts: "30 days", pricePaise: 530000, mrpPaise: 760000 },
    { id: "60", label: "60 sachets", lasts: "60 days", pricePaise: 930000, mrpPaise: 1330000 },
    { id: "90", label: "90 sachets", lasts: "90 days", pricePaise: 1300000, mrpPaise: 1860000 },
  ],
  flavours: [
    { id: "cocoa", name: "Real Cocoa", note: "Best in lukewarm water, never hot." },
    { id: "orange", name: "Natural Orange", note: "Best in cool water." },
  ],
  serving: { value: "1 sachet a day", pending: "Serving size" },
  directions: { value: "Stir one sachet into 250 ml of water every morning, on an empty stomach. Use lukewarm water for Real Cocoa and cool water for Natural Orange. Never use hot water.", pending: "Approved directions" },
  otherIngredients: { value: "Nattokinase from fermented soybean, and oat fibre (beta glucan), with real cocoa or natural orange flavour. Amount of oat fibre and full label list: XXXXX", pending: "Full ingredient list" },
  nutrition: { value: null, pending: "Nutrition table" },
  storage: { value: null, pending: "Storage instructions" },
  shelfLife: { value: null, pending: "Shelf life" },
  origin: { value: null, pending: "Country of origin" },
  manufacturer: { value: null, pending: "Manufacturer name and address" },
  licence: { value: null, pending: "FSSAI licence number" },
  inStock: true,

  readFirst: "On blood thinners or aspirin, or having surgery? Ask your doctor before you take this. Contains soy and oats.",
  warnings: [
    "Do not take it with blood thinners such as warfarin, heparin or DOACs, or with antiplatelet medicines such as aspirin or clopidogrel, unless your doctor agrees.",
    "Do not take it if you have a bleeding disorder, a past brain bleed, an active ulcer or stomach bleed, or very low blood pressure.",
    "Do not take it if you are allergic to soy, natto or oats.",
    "Ask your doctor first if you often take painkillers such as ibuprofen, naproxen or diclofenac, or high-dose fish oil.",
    "Not for anyone who is pregnant, breastfeeding or under 18.",
    "Having surgery or dental work? Stop at least 14 days before, and tell the team that you take nattokinase.",
    "Stop and get medical help if you notice unusual bruising, bleeding that won’t stop, black stools or a sudden severe headache.",
    "It is not a clot treatment. For a suspected heart attack or stroke, call your local emergency number (112 in India).",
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
      question: "Do you have a bleeding disorder, an active ulcer, a past brain bleed or very low blood pressure?",
      ifYes: "stop",
      message: "We can’t sell you Natto with this answer. It may raise the risk of bleeding, or lower your blood pressure further.",
    },
    {
      id: "soy",
      question: "Are you allergic to soy, natto or oats?",
      ifYes: "stop",
      message: "Natto contains soy and oat fibre, so it isn’t suitable for you.",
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
      message: "Stop at least 14 days before, tell your surgeon or dentist, and follow their advice.",
    },
  ],

  glance: {
    what: "An enzyme",
    from: "Fermented soybeans, a traditional breakfast in Japan",
    studied: "Blood pressure and artery walls. Results are mixed.",
    notFor: "Anyone on blood thinners or aspirin, unless their doctor agrees",
  },
  why: "It has been studied in people. Its strength is a number that means something, in FU. And we know who shouldn’t take it, so we can say so on the front. Those are three of our four rules. The fourth, a regulatory adviser’s review, comes before we sell.",
  science: [
    ["What it is", "An enzyme of 275 amino acids, made by the bacterium that turns soybeans into natto."],
    ["What it does", "In laboratory tests it cuts fibrin, the protein mesh that holds a blood clot together. That is called fibrinolytic activity."],
    ["What FU measures", "How fast an enzyme breaks down fibrin in a standard test. It counts work, not weight."],
    ["Lab or people?", "Cutting fibrin in a dish is not proof of a benefit in a person. Trials in people are fewer, and their results are mixed."],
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
      figure: "threads",
    },
    {
      id: "what-is-nattokinase",
      nav: "Nattokinase",
      title: "The enzyme in the threads",
      body: [
        "Nattokinase is a protein of 275 amino acids that the bacterium makes as natto ferments. It was first described in 1987.",
        "It is an enzyme, which means it does a job on other molecules. In the laboratory, it cuts fibrin, the mesh of protein that holds a blood clot together.",
      ],
      sources: ["chen-2022"],
    },
    {
      id: "what-is-fibrin",
      nav: "Fibrin",
      title: "The mesh that holds a clot",
      body: [
        "Fibrin is a protein your body makes when you bleed. Its threads knit into a mesh that holds a clot in place while the wound heals.",
        "When the clot has done its work, your body clears the mesh with an enzyme of its own, called plasmin. Nattokinase comes from a different source, and in laboratory tests it cuts the same mesh.",
      ],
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
      "Whether 10,000 FU a day, the amount in each sachet, is better than less. Most controlled trials used about 2,000 FU, and we know of no placebo-controlled trial at 10,000.",
      "What this finished product does. It has not been tested in a clinical trial.",
    ],
    studies: ["li-2023", "hodis-2021", "kim-2008", "chen-2022", "chang-2008"],
  },
  faqs: [
    {
      q: "Is this the same as eating natto?",
      a: "No. Natto is a whole food with fibre, protein and vitamin K. This is one enzyme from it, in a measured amount, with oat fibre and a flavour.",
    },
    {
      q: "Why 10,000 FU?",
      a: "It is a measured amount, stated on the front. It is also higher than the amounts used in most controlled trials, so we can’t tell you that it works better. If in doubt, ask your doctor.",
    },
    {
      q: "Which flavour should I choose?",
      a: "Real Cocoa is richer and suits lukewarm water. Natural Orange is brighter and suits cool water. Both hold the same 10,000 FU.",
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
