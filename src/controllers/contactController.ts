import type { ContactPayload } from "@/types/service";

export type ValidationResult = { ok: true; data: ContactPayload } | { ok: false; errors: Record<string, string> };

export const ContactController = {
  validate(input: Partial<ContactPayload>): ValidationResult {
    const errors: Record<string, string> = {};
    const name = input.name?.trim() ?? "";
    const email = input.email?.trim() ?? "";
    const message = input.message?.trim() ?? "";
    if (name.length < 2) errors.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email";
    if (message.length < 10) errors.message = "Message must be at least 10 characters";
    return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data: { name, email, message } };
  },
  async submit(data: ContactPayload) {
    // TODO: connect an email provider (Resend, Nodemailer...) here
    console.log("New contact message:", data);
    return { success: true };
  },
};
