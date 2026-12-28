import type { ContactPayload } from "@/types/service";
import { siteConfig } from "@/config/site";

export type ValidationResult = { ok: true; data: ContactPayload } | { ok: false; errors: Record<string, string> };

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export const ContactController = {
  validate(input: Record<string, unknown>): ValidationResult {
    const errors: Record<string, string> = {};
    const name = text(input.name);
    const email = text(input.email);
    const phone = text(input.phone);
    const message = text(input.message);
    if (name.length < 2) errors.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email";
    if (message.length < 10) errors.message = "Message must be at least 10 characters";
    return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data: { name, email, phone, message } };
  },
  /** WhatsApp chat with the business, with the visitor's details already typed in. */
  whatsappUrl({ name, email, phone, message }: ContactPayload) {
    const lines = [
      `Hi ${siteConfig.name}, I have a project enquiry.`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      ...(phone ? [`Phone: ${phone}`] : []),
      "",
      message,
    ];
    return `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}?text=${encodeURIComponent(lines.join("\n"))}`;
  },
};
