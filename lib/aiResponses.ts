export interface AIResponse {
  keywords: string[];
  response: string;
  speakText: string;
}

export const AI_RESPONSES: AIResponse[] = [
  {
    keywords: ["size", "size?", "konsa size", "kaunsa size", "fit", "sizing"],
    response:
      "Sunita didi, aapne 6 mahine pehle Brand A ka L kurta liya tha, fit tha. Iss Brand B ka L thoda chhota chalta hai. Aap XL le lo, safe rahega. 😊",
    speakText:
      "Sunita didi, aapne chhe mahine pehle Brand A ka L kurta liya tha, fit tha. Iss Brand B ka L thoda chhota chalta hai. Aap XL le lo, safe rahega.",
  },
  {
    keywords: ["fabric", "kapda", "material", "cloth", "quality"],
    response:
      "Didi, ye kurta 60% cotton aur 40% polyester ka bana hai. Daily wear ke liye bilkul theek hai – na zyada hot, na zyada thin. Ghar pe hand wash karein, bilkul fresh rahega! 👗",
    speakText:
      "Didi, ye kurta saath percent cotton aur chaalis percent polyester ka bana hai. Daily wear ke liye bilkul theek hai.",
  },
  {
    keywords: ["discount", "offer", "coupon", "price", "cheap"],
    response:
      "Sorry didi, abhi koi additional discount nahi hai is product pe. Lekin ye already 50% off pe hai! ₹299 mein bahut accha deal hai. Free delivery bhi milegi. 💝",
    speakText:
      "Sorry didi, abhi koi additional discount nahi hai. Lekin ye already pachaas percent off pe hai.",
  },
  {
    keywords: ["washing", "wash", "care", "dhona", "clean"],
    response:
      "Hand wash cold karein didi! Machine wash mein color fade ho sakta hai. Seedha dhoop mein mat sukhaein – chhaon mein sukhao toh rang lamba chalega. 🌿",
    speakText:
      "Hand wash cold karein didi. Machine wash mein color fade ho sakta hai. Chhaon mein sukhao toh rang lamba chalega.",
  },
  {
    keywords: ["delivery", "shipping", "kitne din", "when", "kab"],
    response:
      "Didi, aapke area Bilaspur mein free delivery hai! Kal tak pahunch jayega. Order aaj karo toh kal subah tak delivery ho jayegi. 🚚",
    speakText:
      "Didi, aapke area Bilaspur mein free delivery hai. Kal tak pahunch jayega.",
  },
  {
    keywords: ["return", "refund", "wapas", "exchange", "replace"],
    response:
      "Kavach Saathi return process bahut aasaan hai didi! 7-day return policy hai. Ek 15-second video mein product dikhao – tag, packaging, aur product – aur refund 24 ghante mein process ho jayega! 🛡️",
    speakText:
      "Kavach Saathi return process bahut aasaan hai didi. Saat din ki return policy hai. Refund chaubees ghante mein process ho jayega.",
  },
  {
    keywords: ["color", "rang", "shade", "pink", "blue"],
    response:
      "Didi, ye kurta photo mein jo dikha hai exactly wahi hai – light pink with floral print. Real photo mein hum guarantee dete hain! Kavach Saathi ne image verify ki hai. 🌸",
    speakText:
      "Didi, ye kurta photo mein jo dikha hai exactly wahi hai. Kavach Saathi ne image verify ki hai.",
  },
  {
    keywords: ["hello", "hi", "helo", "namaste", "namaskar", "hey"],
    response:
      "Namaste didi! Main Kavach Saathi AI hoon – aapki shopping mein madad karne ke liye. Size, fabric, delivery, ya return ke baare mein kuch bhi poochhein! 🛡️✨",
    speakText:
      "Namaste didi. Main Kavach Saathi AI hoon, aapki shopping mein madad karne ke liye.",
  },
  {
    keywords: ["seller", "brand", "company", "shop"],
    response:
      "Ye product Surat Fashion Hub ne list kiya hai – Meesho ka verified seller hai. Unka rating 4.8/5 hai aur 98% on-time delivery record hai. Kavach Saathi ne seller ko verify kiya hai! ✅",
    speakText:
      "Ye product Surat Fashion Hub ne list kiya hai, Meesho ka verified seller hai. Kavach Saathi ne seller ko verify kiya hai.",
  },
];

export function getAIResponse(userMessage: string): AIResponse {
  const lower = userMessage.toLowerCase();
  const matched = AI_RESPONSES.find((r) =>
    r.keywords.some((kw) => lower.includes(kw))
  );
  return (
    matched || {
      keywords: [],
      response:
        "Didi, aapka sawaal samajh mein aaya. Main iske baare mein pata karta/karti hoon. Kya aap size, fabric, delivery ya return ke baare mein jaanna chahti hain? 🤔",
      speakText:
        "Didi, aapka sawaal samajh mein aaya. Kya aap size, fabric, delivery ya return ke baare mein jaanna chahti hain?",
    }
  );
}

export const QUICK_QUESTIONS = [
  "What size should I buy?",
  "How's the fabric quality?",
  "Any discount available?",
  "How to wash this?",
  "When will it deliver?",
  "Return policy?",
];
