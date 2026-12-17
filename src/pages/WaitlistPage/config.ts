export type WaitlistKind = "personal" | "business";
export type WaitlistFieldName = "email" | "businessName";

export interface Registration {
  email: string;
  businessName: string;
}

export interface WaitlistFormState extends Registration {
  pending: boolean;
  error: string;
  fieldErrors: Partial<Record<WaitlistFieldName, string>>;
  submitted: Registration | null;
}

export function createFormState(): WaitlistFormState {
  return {
    email: "",
    businessName: "",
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
    description: [
      "Tell us about your company.",
      "Be the first 20 companies on Eldora and keep the Founder offer.",
    ],
    submitLabel: "Coming soon",
    registrationEnabled: false,
    switchLabel: "Also join the Virtual Account Waitlist",
    nextTab: "personal",
  },
} as const;
