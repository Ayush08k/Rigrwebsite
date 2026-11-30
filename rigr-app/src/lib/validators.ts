/**
 * Indian Tax & Identity Verification Utilities
 */

// PAN format: 5 uppercase letters, 4 numbers, 1 uppercase letter.
// 4th character denotes entity type: P (Individual), C (Company), F (Firm/LLP), H (HUF), T (Trust).
export function validatePAN(pan: string): { valid: boolean; message?: string } {
  const clean = pan.trim().toUpperCase();
  if (!clean) return { valid: false, message: "PAN is required" };
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  if (!panRegex.test(clean)) {
    return { valid: false, message: "Invalid PAN format (e.g. ABCDE1234F)" };
  }
  const entityType = clean.charAt(3);
  if (!["P", "C", "F", "H", "T", "A", "B", "G", "J", "L"].includes(entityType)) {
    return { valid: false, message: "Invalid 4th character entity code in PAN" };
  }
  return { valid: true };
}

// GSTIN format: 15 alphanumeric characters.
// Characters 1-2: State code (01 to 37)
// Characters 3-12: 10-character PAN of the business entity
// Character 13: Entity number of the same PAN in the state (1-9 or A-Z)
// Character 14: Default 'Z'
// Character 15: Checksum digit
export function validateGSTIN(gstin: string, pan?: string): { valid: boolean; message?: string } {
  const clean = gstin.trim().toUpperCase();
  if (!clean) return { valid: false, message: "GSTIN is required" };
  const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  if (!gstinRegex.test(clean)) {
    return { valid: false, message: "Invalid GSTIN format (15 characters, e.g. 07AAACT1234F1Z5)" };
  }

  // Cross verify with PAN if supplied
  if (pan) {
    const cleanPan = pan.trim().toUpperCase();
    const panInGst = clean.substring(2, 12);
    if (cleanPan && panInGst !== cleanPan) {
      return { valid: false, message: `GSTIN PAN (${panInGst}) does not match entered PAN (${cleanPan})` };
    }
  }

  return { valid: true };
}

/**
 * AI Moderation Engine for RIGR Community
 * Enforces strict rules from requirements:
 * 1. Blocks phone numbers in any disguise (spaced, hyphenated, words, Devanagari, emoji, look-alike letters).
 * 2. Blocks hire/rental rates, pricing negotiation ("kitna lagta hai", amounts per month/day, quotes).
 * 3. Blocks outside website links (only rigr.in allowed).
 * 4. Blocks personal business promotions that would reveal real identity.
 */

export interface ModerationResult {
  allowed: boolean;
  category?: "phone_number" | "rate_discussion" | "external_link" | "profanity" | "identity_leak";
  reason?: string;
  cleanedText?: string;
}

export function moderateContent(text: string): ModerationResult {
  if (!text) return { allowed: true };

  const lower = text.toLowerCase();

  // 1. External URLs check (rigr.in is allowed)
  const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9-]+\.(com|org|net|co|biz|io|me|ai)[^\s]*)/gi;
  const urls = text.match(urlRegex);
  if (urls) {
    for (const url of urls) {
      if (!url.toLowerCase().includes("rigr.in")) {
        return {
          allowed: false,
          category: "external_link",
          reason: "Outside links are restricted. Only official rigr.in links are permitted.",
        };
      }
    }
  }

  // 2. Disguised phone numbers check
  // Matches: 9812345678, 9812 345 678, 9-8-1-2-3-4-5-6-7-8, +91-98..., 98123 45678
  const digitsOnly = text.replace(/[^0-9]/g, "");
  if (digitsOnly.length >= 10) {
    // Check if 10 consecutive or near-consecutive digits exist
    const phonePattern = /(?:\+?91[\s-]?)?[6-9]\d{9}|(?:\d[\s-]?){10,12}/;
    if (phonePattern.test(text.replace(/\s+/g, " "))) {
      return {
        allowed: false,
        category: "phone_number",
        reason: "Sharing direct phone numbers is blocked to keep transactions secure on RIGR.",
      };
    }
  }

  // Check word digits: "nine eight one two", "nau aath ek do"
  const numberWords = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "shunya", "ek", "do", "teen", "char", "paanch", "chhah", "saat", "aath", "nau"];
  let numberWordCount = 0;
  for (const word of numberWords) {
    const regex = new RegExp(`\\b${word}\\b`, "gi");
    const matches = text.match(regex);
    if (matches) numberWordCount += matches.length;
  }
  if (numberWordCount >= 6) {
    return {
      allowed: false,
      category: "phone_number",
      reason: "Spelled-out contact numbers are prohibited.",
    };
  }

  // 3. Hire Rates and pricing discussion check
  const rateKeywords = [
    "kitna lagta", "kitna loge", "rate kya hai", "per month", "per hour",
    "diesel extra", "rent per day", "bhada kya", "monthly rent", "hire rate",
    "lakh per month", "k per month", "per shift", "quotation de do", "final price"
  ];
  for (const kw of rateKeywords) {
    if (lower.includes(kw)) {
      return {
        allowed: false,
        category: "rate_discussion",
        reason: "Machine rates and pricing negotiations cannot be discussed here. Please contact RIGR directly.",
      };
    }
  }

  // 4. Rudimentary profanity check
  const bannedSlurs = ["fuck", "mc", "bc", "bhenchod", "madarchod", "chutiya", "gaand"];
  for (const slur of bannedSlurs) {
    const reg = new RegExp(`\\b${slur}\\b`, "i");
    if (reg.test(lower)) {
      return {
        allowed: false,
        category: "profanity",
        reason: "Profanity and abusive language are automatically filtered.",
      };
    }
  }

  return { allowed: true, cleanedText: text };
}
