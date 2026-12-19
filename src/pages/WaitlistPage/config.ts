export type WaitlistKind = "personal" | "business";
export type WaitlistFieldName =
  "fullName" | "email" | "businessName" | "country";

export interface Registration {
  fullName: string;
  email: string;
  businessName: string;
  country: string;
}

export interface WaitlistFormState extends Registration {
  pending: boolean;
  error: string;
  fieldErrors: Partial<Record<WaitlistFieldName, string>>;
  submitted: Registration | null;
}

export function createFormState(): WaitlistFormState {
  return {
    fullName: "",
    email: "",
    businessName: "",
    country: "",
    pending: false,
    error: "",
    fieldErrors: {},
    submitted: null,
  };
}

export const waitlistContent = {
  personal: {
    title: ["Join the", "Waitlist"],
    description: ["Get your Virtual Account first in January."],
    submitLabel: "Continue",
    registrationEnabled: true,
    switchLabel: "Also register a Business",
    nextTab: "business",
  },
  business: {
    title: ["Join the", "Business", "Waitlist"],
    description: ["Get your early access on Eldora Business"],
    submitLabel: "Join Business Waitlist",
    registrationEnabled: true,
    switchLabel: "Also join the Virtual Account Waitlist",
    nextTab: "personal",
  },
} as const;
