import { contactDetails } from "@/lib/site";

export const DONATE_PRESET_AMOUNTS = [25, 50, 100, 250, 500] as const;

export const DONATE_MIN_USD = 5;

export type DonateTierId = "seed" | "growth" | "network";

export const TIER_SUGGESTED_AMOUNTS: Record<DonateTierId, number> = {
  seed: 100,
  growth: 750,
  network: 5000,
};

export function parseTierParam(param: string | null): DonateTierId | null {
  if (param === "seed" || param === "growth" || param === "network") {
    return param;
  }
  return null;
}

export function parseAmountParam(param: string | null): number | null {
  if (!param) return null;
  const n = Number(param);
  if (!Number.isFinite(n) || n < DONATE_MIN_USD) return null;
  return Math.round(n * 100) / 100;
}

export function getPaypalMeUrl(amountUsd: number): string | null {
  const handle = import.meta.env.VITE_PAYPAL_ME_USERNAME?.trim();
  if (!handle) return null;
  const rounded = Math.round(amountUsd * 100) / 100;
  return `https://paypal.me/${encodeURIComponent(handle)}/${rounded}`;
}

export function getStripeDonateUrl(): string | null {
  const url = import.meta.env.VITE_DONATE_STRIPE_URL?.trim();
  return url || null;
}

export type BankTransferDetails = {
  bankName: string;
  accountName: string;
  accountNumber: string;
  branch?: string;
  swift?: string;
};

export function getBankTransferDetails(): BankTransferDetails | null {
  const accountNumber = import.meta.env.VITE_DONATE_ACCOUNT_NUMBER?.trim();
  const bankName = import.meta.env.VITE_DONATE_BANK_NAME?.trim();
  if (!accountNumber || !bankName) return null;

  return {
    bankName,
    accountName:
      import.meta.env.VITE_DONATE_ACCOUNT_NAME?.trim() || "AgriMove Ghana",
    accountNumber,
    branch: import.meta.env.VITE_DONATE_BANK_BRANCH?.trim() || undefined,
    swift: import.meta.env.VITE_DONATE_BANK_SWIFT?.trim() || undefined,
  };
}

export function donationReferenceLine(amountUsd: number): string {
  return `AgriMove Donation — USD ${amountUsd.toFixed(2)}`;
}

export function wireInstructionsMailto(amountUsd: number): string {
  const subject = encodeURIComponent("Wire transfer — AgriMove donation");
  const body = encodeURIComponent(
    `Hello,\n\nI would like to send a wire transfer of USD ${amountUsd.toFixed(2)}.\n\nPlease share the official account details and reference line to use.\n\nThank you.`
  );
  return `mailto:${contactDetails.email}?subject=${subject}&body=${body}`;
}
