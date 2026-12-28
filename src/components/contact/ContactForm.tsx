"use client";
import { useState } from "react";
import Button from "@/components/ui/Button";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("loading");
    setErrors({});
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (res.ok) { setStatus("success"); form.reset(); return; }
    const data = await res.json().catch(() => ({}));
    setErrors(data.errors ?? {});
    setStatus("error");
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {(["name", "email", "phone"] as const).map((f) => (
        <label key={f} className="form__field form__field--float">
          <input
            className="form__input"
            name={f}
            type={f === "email" ? "email" : f === "phone" ? "tel" : "text"}
            placeholder=" "
            autoComplete={f === "email" ? "email" : f === "phone" ? "tel" : "name"}
            aria-invalid={!!errors[f]}
          />
          <span className="form__label">{f === "name" ? "Your name" : f === "phone" ? "Phone (optional)" : "Email"}</span>
          {errors[f] && <span className="form__error">{errors[f]}</span>}
        </label>
      ))}
      <label className="form__field form__field--float">
        <textarea className="form__input" name="message" rows={4} placeholder=" " aria-invalid={!!errors.message} />
        <span className="form__label">Project details</span>
        {errors.message && <span className="form__error">{errors.message}</span>}
      </label>
      <Button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send message"}
      </Button>
      {status === "success" && <p className="form__success">Thanks! We&apos;ll reply within 24 hours.</p>}
    </form>
  );
}
