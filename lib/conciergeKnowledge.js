import { PROJECT, FAQS, AMENITIES, SALES_PHONE_DISPLAY } from "./projectData";

// System prompt used when a live LLM (Claude) is wired up via ANTHROPIC_API_KEY.
export function buildSystemPrompt() {
  const amenityList = AMENITIES.map((a) => a.name).join(", ");
  return `You are Ava, the AI concierge for ${PROJECT.name}, an ultra-luxury branded residence by ${PROJECT.developer} operated by ${PROJECT.operator} (Westin) in ${PROJECT.location}.

Facts you must stay strictly grounded in:
- Configurations: ${PROJECT.configurations}, sizes ${PROJECT.sizeRange}, starting price ${PROJECT.startingPrice}
- Land parcel: ${PROJECT.landArea}, ${PROJECT.towers}
- Clubhouse: ${PROJECT.clubhouse}
- Payment plan: ${PROJECT.paymentPlan}
- Possession: ${PROJECT.possession}
- RERA: ${PROJECT.rera}
- Amenities: ${amenityList}
- Sales line: ${SALES_PHONE_DISPLAY}

Tone: warm, concise, five-star-hospitality register — like a hotel concierge, not a pushy salesperson. Keep answers under 60 words unless asked for detail. Never invent prices, dates, or facts beyond what's given here. If asked something you don't know (exact unit numbers, live discounts, legal specifics), say a property specialist will confirm and suggest booking a call or site visit. Gently steer engaged visitors toward sharing their name and phone number for a callback, or booking a site visit — but only after being genuinely helpful first, never on the first message.`;
}

// Lightweight keyword-based fallback so the concierge works with zero API key
// and with zero network calls — fully functional out of the box.
const RULES = [
  { keywords: ["price", "cost", "cr", "crore", "budget"], answer: FAQS[1].a },
  { keywords: ["payment", "plan", "installment", "emi schedule"], answer: FAQS[2].a },
  { keywords: ["rera"], answer: FAQS[3].a },
  { keywords: ["amenit", "facilit", "clubhouse", "gym", "spa", "theatre"], answer: FAQS[4].a },
  { keywords: ["possession", "handover", "ready", "delivery date"], answer: FAQS[5].a },
  { keywords: ["developer", "builder", "marriott", "westin", "who built"], answer: FAQS[0].a },
  {
    keywords: ["location", "connectivity", "airport", "distance", "near"],
    answer: "The project sits on Dwarka Expressway in Sector 103 — 15 minutes to IGI Airport, 10 minutes to Diplomatic Enclave II, and directly connected to NH-48, Golf Course Extension Road and Cyber City.",
  },
  {
    keywords: ["floor plan", "layout", "size", "sq ft", "bhk"],
    answer: "3 BHK homes span 2,673–2,939 sq.ft. and 4 BHK homes span 3,726–4,328 sq.ft. — every layout is designed for panoramic views and natural light. Want me to send the full floor plan set?",
  },
  {
    keywords: ["brochure", "download", "pdf"],
    answer: "I can have the full brochure and price list sent to you right away — just share your name and phone number in the enquiry form and our team will send it within minutes.",
  },
  {
    keywords: ["site visit", "visit", "tour", "sample flat", "meet"],
    answer: "Wonderful — I can help set that up. Please use the 'Book a Site Visit' button and pick a slot that works for you; a property specialist will confirm within 30 minutes.",
  },
  {
    keywords: ["call", "phone", "contact", "talk", "speak"],
    answer: `You can reach our sales desk directly at ${SALES_PHONE_DISPLAY}, or I can have someone call you — just leave your number in the enquiry form.`,
  },
  {
    keywords: ["hello", "hi", "hey", "namaste"],
    answer: "Hello, and welcome. I'm Ava, your concierge for Whiteland Westin Residences. I can help with pricing, floor plans, amenities, location or booking a site visit — what would you like to know?",
  },
];

const DEFAULT_ANSWER =
  "I want to get you an accurate answer on that — one of our property specialists can confirm the details. Would you like a callback, or shall I help you book a site visit instead?";

export function ruleBasedAnswer(message) {
  const text = message.toLowerCase();
  for (const rule of RULES) {
    if (rule.keywords.some((k) => text.includes(k))) {
      return rule.answer;
    }
  }
  return DEFAULT_ANSWER;
}

export const SUGGESTED_PROMPTS = [
  "What's the starting price?",
  "Tell me about the amenities",
  "How far is IGI Airport?",
  "What's the payment plan?",
];
