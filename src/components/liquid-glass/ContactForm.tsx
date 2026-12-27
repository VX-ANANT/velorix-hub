import { useRef, useState } from "react";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { GlassInput, GlassInputError } from "./glass-input";
import { GlassSelect } from "./glass-select";
import { GlassActionButton } from "./glass-action-button";
import { toast } from "./glass-toast";
import { supportEmailUrl } from "./policy";

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState<string | null>("General enquiry");
  return <section className="dark mt-10 rounded-2xl border border-border bg-card p-5 sm:p-8">
    <h2 className="text-2xl font-semibold text-foreground">Write to VeloRix</h2>
    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Prepare your message here. Your email app opens next—you review it and press Send there.</p>
    <form ref={form} className="mt-6 space-y-6" onSubmit={(e) => { e.preventDefault(); form.current?.querySelector<HTMLButtonElement>("#support-submit")?.click(); }}>
      <Field className="space-y-2"><FieldLabel className="text-sm font-medium text-foreground">Your name</FieldLabel><GlassInput size="lg" required value={name} onValueChange={setName} maxLength={80} autoComplete="name" clearLabel="Clear name" material="tinted" className="vx-glass-field w-full" /><GlassInputError hideAfter={0}>Enter your name.</GlassInputError></Field>
      <Field className="space-y-2"><FieldLabel className="text-sm font-medium text-foreground">Email address</FieldLabel><GlassInput size="lg" required type="email" value={email} onValueChange={setEmail} maxLength={254} autoComplete="email" clearLabel="Clear email" material="tinted" className="vx-glass-field w-full" /><GlassInputError hideAfter={0}>Enter a valid email address.</GlassInputError></Field>
      <GlassSelect label="Enquiry category" value={category} onValueChange={setCategory} tempo="quick" className="w-full" options={["General enquiry", "Tournament dispute", "Withdrawal issue", "Bug report", "Partnership"].map(label => ({value:label,label}))} />
      <div className="space-y-2"><label htmlFor="support-message" className="block text-sm font-medium text-foreground">Message</label><textarea id="support-message" required maxLength={3000} value={message} onChange={e => setMessage(e.target.value)} rows={5} className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-foreground focus-visible:outline-2 focus-visible:outline-primary" /></div>
      <GlassActionButton id="support-submit" size="lg" material="tinted" className="vx-glass-action" resetKey={`${name}|${email}|${message}|${category}`} pendingLabel="Preparing…" successLabel="Email prepared" errorLabel="Try again" onAction={() => {
        if (!form.current?.reportValidity()) {
          requestAnimationFrame(() => form.current?.querySelector<HTMLInputElement>("input:invalid, textarea:invalid")?.focus());
          throw new Error("Check the required fields.");
        }
        window.location.href = supportEmailUrl(category ?? "General enquiry", name, email, message);
        toast.info("Email prepared", { description: "Review it in your email app and press Send. Nothing has been sent yet." });
      }}>Open email app</GlassActionButton>
    </form>
  </section>;
}
