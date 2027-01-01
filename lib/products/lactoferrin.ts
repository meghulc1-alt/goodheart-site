import type { Product } from "./types.ts";

export const lactoferrin: Product = {
  slug: "lactoferrin",
  code: "LW-02",
  name: "Lactoferrin",
  fullName: "Longwave Lactoferrin",
  ingredient: "Lactoferrin",
  ingredientType: "Protein",
  source: "Cow’s milk",
  categories: ["iron-and-nutrient-balance"],
  contains: ["Milk"],
  colour: { name: "Amber", ground: "#EDA65A", line: "#C98437", stage: "#E9E6E0" },
  waves: 2.8,
  pack: {
    nameSize: 270,
    note: ["Health supplement", "Contains milk.", "Not an iron", "supplement."],
    hasRenders: true,
  },
  summary: "A milk protein that holds on to iron.",
  description: [
    "Lactoferrin is a protein found in milk, tears and saliva. Each molecule has two lobes, and each lobe can hold one atom of iron.",
    "Longwave Lactoferrin is that one protein, from cow’s milk: 1,000 mg in one softgel, once a day.",
  ],

  strength: { value: "1,000 mg per softgel", pending: "Strength in mg" },
  format: { value: "Softgel", pending: "Format" },
  packs: [{ id: "30", label: "30 softgels", lasts: "30 days", pricePaise: 1199900, mrpPaise: 1499900 }],
  flavours: [],
  serving: { value: "1 softgel a day", pending: "Serving size" },
  directions: { value: "Take one softgel a day with water, with or without food.", pending: "Approved directions" },
  otherIngredients: { value: "Lactoferrin from cow’s milk is the only active ingredient. Softgel shell and full label list: XXXXX", pending: "Full ingredient list" },
  nutrition: { value: null, pending: "Nutrition table" },
  storage: { value: "Keep the cap closed tightly, in a cool, dry place.", pending: "Storage instructions" },
  shelfLife: { value: null, pending: "Shelf life" },
  origin: { value: null, pending: "Country of origin" },
  manufacturer: { value: null, pending: "Manufacturer name and address" },
  licence: { value: null, pending: "FSSAI licence number" },
  inStock: true,

  readFirst: "Made from cow’s milk. Don’t take it if you have a milk protein allergy. It is not an iron supplement.",
  warnings: [
    "Do not take it if you are allergic to cow’s milk protein.",
    "It is not an iron supplement. If you have low iron, or think you might, speak to your doctor.",
    "Pregnant, breastfeeding or under 18? Speak to your doctor first.",
    "Taking a prescribed medicine, or living with a medical condition? Speak to your doctor first.",
    "Stop taking it and speak to a doctor if you notice any unusual effect.",
  ],
  safetyQuestions: [
    {
      id: "milk",
      question: "Are you allergic to cow’s milk protein?",
      ifYes: "stop",
      message: "Lactoferrin comes from cow’s milk, so it isn’t suitable for you.",
    },
    {
      id: "iron",
      question: "Are you buying this to treat low iron or anaemia?",
      ifYes: "stop",
      message: "Lactoferrin is not an iron supplement and not a treatment. Please speak to your doctor about low iron.",
    },
    {
      id: "pregnant",
      question: "Are you pregnant, breastfeeding, under 18 or taking a prescribed medicine?",
      ifYes: "ask",
      message: "Speak to your doctor before you start.",
    },
  ],

  glance: {
    what: "A protein",
    from: "Cow’s milk",
    studied: "Infections and inflammation. In adults, pooled trials found no difference in infections.",
    notFor: "Anyone with a milk protein allergy",
  },
  why: "It has been studied in people. We can say exactly how much is in each softgel. And we know who shouldn’t take it, so we can say so on the front. Those are three of our four rules. The fourth, a regulatory adviser’s review, comes before we sell.",
  science: [
    ["What it is", "A protein found in milk, tears and saliva. Ours comes from cow’s milk."],
    ["How it holds iron", "It folds into two lobes. Each lobe has a cleft that closes around one iron atom."],
    ["What it does", "In the body it is one of several proteins that bind iron. It belongs to the same family as transferrin, which carries iron in blood."],
    ["Is it iron?", "No. It is not an iron supplement, and it should not be taken to treat low iron."],
  ],
  chapters: [
    {
      id: "what-is-lactoferrin",
      nav: "Lactoferrin",
      title: "A protein you have met before",
      body: [
        "Lactoferrin was first found in cow’s milk in 1939, and purified in the 1960s. The name joins the Latin words for milk and iron.",
        "Your own body makes it too. It belongs to the same family as transferrin, the protein that carries iron in blood.",
      ],
      figure: "chain",
      sources: ["ashraf-2023"],
    },
    {
      id: "where-it-is-found",
      nav: "Where it’s found",
      title: "Richest in the first milk",
      body: [
        "Milk, tears and saliva all contain lactoferrin. There is most of it in colostrum, the milk made in the first days after birth.",
        "One review gives about 2 to 5 mg in each millilitre of cow’s colostrum, and about 0.1 to 0.3 mg in ordinary cow’s milk. Figures vary between sources.",
      ],
      figure: "milk-bars",
      sources: ["ashraf-2023"],
    },
    {
      id: "two-lobes",
      nav: "Two lobes",
      title: "One chain, folded into two halves",
      body: [
        "A molecule of cow’s lactoferrin is a single chain of 689 amino acids. It folds into two rounded lobes joined by a short helix.",
        "Each lobe has a cleft with room for one iron atom. When iron arrives, the lobe closes around it.",
      ],
      figure: "two-lobes",
      sources: ["ianiro-2023"],
    },
    {
      id: "iron-binding",
      nav: "Iron binding",
      title: "Holding iron is not giving iron",
      body: [
        "Lactoferrin binds iron tightly, and reviews report that it keeps hold even when its surroundings turn acidic.",
        "That makes it an iron-binding protein. It does not make it a source of iron, and it should not be taken to treat low iron.",
      ],
      sources: ["kowalczyk-2022"],
    },
  ],
  evidence: {
    headline: "Well described. Less certain in adults.",
    known: [
      "Its structure, and how it holds iron, are well described.",
      "It is naturally present in milk, tears and saliva.",
      "It is a milk protein, so it is unsafe for people with a milk protein allergy.",
    ],
    studied: [
      "Respiratory infections. Pooled trials found fewer infections in infants and children who took it, many of them in fortified formula.",
      "The same review found no difference in adults.",
      "Markers of inflammation. Results in adults are mixed.",
    ],
    open: [
      "Whether healthy adults notice any benefit.",
      "The best daily amount for an adult.",
      "What this finished product does. It has not been tested in a clinical trial.",
    ],
    studies: ["berthon-2022", "ali-2021", "kowalczyk-2022", "ianiro-2023", "ashraf-2023"],
  },
  faqs: [
    {
      q: "Is it an iron supplement?",
      a: "No. Lactoferrin binds iron. It is not a source of it. If you think you need iron, speak to your doctor.",
    },
    {
      q: "I’m lactose intolerant. Can I take it?",
      a: "Lactose is a sugar and lactoferrin is a protein, so they are different things. We’ll confirm whether the finished product contains any lactose before it goes on sale.",
    },
    {
      q: "I have a milk allergy. Can I take it?",
      a: "No. Lactoferrin is a milk protein.",
    },
    {
      q: "Is it vegetarian?",
      a: "Lactoferrin comes from milk. We’ll confirm the full ingredient list, and the vegetarian mark, before the first pack goes on sale.",
    },
    {
      q: "Will I feel anything?",
      a: "Probably not. The research in healthy adults has not shown a clear effect.",
    },
    {
      q: "Do I have to buy it with another product?",
      a: "No. Every Longwave product is sold on its own.",
    },
  ],
};
