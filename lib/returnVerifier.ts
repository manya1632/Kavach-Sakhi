export type ReturnOutcome = "green" | "yellow" | "orange" | "red";

export interface ReturnResult {
  outcome: ReturnOutcome;
  title: string;
  message: string;
  hindiMessage: string;
  confidence: number;
  checks: {
    tag: boolean | null;
    packaging: boolean | null;
    noWear: boolean | null;
  };
  actionLabel: string;
  badgeEarned?: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export function generateReturnResult(): ReturnResult {
  const rand = Math.random();

  if (rand >= 0.4) {
    // GREEN - most likely
    return {
      outcome: "green",
      title: "All Checks Passed! ✅",
      message:
        "Your return request has been verified successfully. Refund will be processed within 24 hours.",
      hindiMessage:
        "Aapka refund 24 ghante mein process hoga. Aapko 'Trusted Returner' Badge bhi mila hai! 🎉",
      confidence: 96,
      checks: { tag: true, packaging: true, noWear: true },
      actionLabel: "Schedule Pickup",
      badgeEarned: "Trusted Returner Badge",
      color: "#10B981",
      bgColor: "#ECFDF5",
      borderColor: "#6EE7B7",
    };
  } else if (rand >= 0.25) {
    // YELLOW
    return {
      outcome: "yellow",
      title: "Mostly Clear ⚠️",
      message:
        "Minor verification needed. Refund will be processed in 3 days after spot-check at hub.",
      hindiMessage:
        "Thodi si verification baaki hai. 3 din mein refund mil jayega hub spot-check ke baad.",
      confidence: 78,
      checks: { tag: true, packaging: true, noWear: null },
      actionLabel: "Schedule Pickup",
      color: "#F59E0B",
      bgColor: "#FFFBEB",
      borderColor: "#FCD34D",
    };
  } else if (rand >= 0.15) {
    // ORANGE
    return {
      outcome: "orange",
      title: "Need One More Angle 📹",
      message:
        "Please upload one more video angle showing the tag clearly for complete verification.",
      hindiMessage:
        "Didi, ek aur angle se video bhej do – tag side clear dikhana hai. Uske baad refund process hoga.",
      confidence: 55,
      checks: { tag: null, packaging: true, noWear: true },
      actionLabel: "Upload Additional Video",
      color: "#F97316",
      bgColor: "#FFF7ED",
      borderColor: "#FDBA74",
    };
  } else {
    // RED
    return {
      outcome: "red",
      title: "Manual Inspection Required 🔍",
      message:
        "Your package will be sent to Meesho hub for physical inspection. If product is intact → full refund + apology. If tampered → refund denied with proof shared.",
      hindiMessage:
        "Aapka package Meesho hub par physical inspection ke liye bheja jayega. Product theek hai toh refund milega.",
      confidence: 22,
      checks: { tag: null, packaging: null, noWear: null },
      actionLabel: "Schedule Pickup for Inspection",
      color: "#EF4444",
      bgColor: "#FEF2F2",
      borderColor: "#FCA5A5",
    };
  }
}
