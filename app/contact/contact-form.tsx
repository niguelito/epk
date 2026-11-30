"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "../components/ui-icon";

export function ContactForm({ email }: { email: string }) {
  const [draftOpened, setDraftOpened] = useState(false);

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const replyEmail = String(form.get("email")).trim();
    const organization = String(form.get("organization")).trim();
    const message = String(form.get("message")).trim();
    const subject = `Performance inquiry from ${name}`;
    const body = [message, "", `Name: ${name}`, `Email: ${replyEmail}`, organization && `Organization: ${organization}`];
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.join("\r\n").trim())}`;
    setDraftOpened(true);
  }

  return (
    <form className="contact-form" action={`mailto:${email}`} method="post" encType="text/plain" onSubmit={openDraft} aria-describedby="contact-form-note">
      <div className="form-pair">
        <label>Name <input name="name" autoComplete="name" required /></label>
        <label>Email <input type="email" name="email" autoComplete="email" required /></label>
      </div>
      <label>Organization <span>(optional)</span><input name="organization" autoComplete="organization" /></label>
      <label>Message <textarea name="message" rows={6} required /></label>
      <div className="form-actions">
        <button className="button button-dark" type="submit">Open email draft <Icon name="arrow" /></button>
        <p id="contact-form-note">Your message opens in your email app.{!email && " The booking address is pending."}</p>
      </div>
      <p className="form-status" role="status">{draftOpened && (email ? "Send the draft from your email app to complete your inquiry." : "The draft will need a recipient before you can send it.")}</p>
    </form>
  );
}
