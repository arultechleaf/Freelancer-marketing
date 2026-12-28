"use client";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { ContactController } from "@/controllers/contactController";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel" },
] as const;

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = ContactController.validate(Object.fromEntries(new FormData(e.currentTarget)));
    if (!result.ok) {
      setErrors(result.errors);
      setWhatsappUrl(null);
      return;
    }
    setErrors({});
    const url = ContactController.whatsappUrl(result.data);
    setWhatsappUrl(url);
    // Must run directly in the submit handler, or browsers block the new tab.
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = url;
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {fields.map((f) => (
        <label key={f.name} className="form__field form__field--float">
          <input
            className="form__input"
            name={f.name}
            type={f.type}
            placeholder=" "
            autoComplete={f.autoComplete}
            aria-invalid={!!errors[f.name]}
          />
          <span className="form__label">{f.label}</span>
          {errors[f.name] && <span className="form__error">{errors[f.name]}</span>}
        </label>
      ))}
      <label className="form__field form__field--float">
        <textarea className="form__input" name="message" rows={4} placeholder=" " aria-invalid={!!errors.message} />
        <span className="form__label">Project details</span>
        {errors.message && <span className="form__error">{errors.message}</span>}
      </label>
      <Button type="submit">Send on WhatsApp</Button>
      {whatsappUrl && (
        <p className="form__success" role="status">
          Almost done! Tap Send in WhatsApp to send us your message.{" "}
          <a href={whatsappUrl} target="_blank" rel="noreferrer"><u>Open WhatsApp again</u></a>
        </p>
      )}
    </form>
  );
}
