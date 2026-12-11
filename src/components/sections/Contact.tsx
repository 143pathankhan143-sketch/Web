import { useState } from "react";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";
import { contact, whatsappLink } from "../../config/site";
import { useReveal } from "../../lib/animations/useReveal";
import TiltCard from "../ui/TiltCard";
import { GmailIcon, WhatsAppIcon } from "../icons/BrandIcons";

/**
 * Contact section — real, backend-free inquiry form.
 * "Send on WhatsApp" opens wa.me and "Send via Email" opens mailto,
 * both pre-filled with the visitor's name, email, and message.
 * Nothing is sent until the visitor confirms inside WhatsApp/email.
 */
export default function Contact() {
  const ref = useReveal<HTMLElement>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const emailOk = /^\S+@\S+\.\S+$/.test(email.trim());
  const valid = name.trim().length > 0 && emailOk && message.trim().length > 0;

  const details = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nProject inquiry:\n${message.trim()}`;

  const sendWhatsApp = () => {
    if (!valid) return;
    const text = `Hi NEXORA! 👋\n\n${details}`;
    window.open(
      `${whatsappLink}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const sendEmail = () => {
    if (!valid) return;
    const subject = `Project inquiry from ${name.trim()}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;
  };

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      className="bg-ivory py-24 [content-visibility:auto] [contain-intrinsic-size:auto_790px]"
    >
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p data-reveal className="eyebrow text-violet">
            Contact
          </p>
          <h2
            id="contact-heading"
            data-reveal
            className="mt-4 font-display text-3xl font-bold sm:text-4xl"
          >
            Let's build something worth showing off.
          </h2>
          <p data-reveal className="mt-4 max-w-md leading-relaxed text-ink/70">
            Tell us about your project — a poster series, a website, a full
            campaign. We reply within one business day.
          </p>

          <a data-reveal href="#demo-form" className="btn btn-primary mt-8">
            Request a Quote
            <ArrowUpRight aria-hidden size={16} />
          </a>

          <ul data-reveal className="mt-10 grid gap-4 sm:grid-cols-2">
            <TiltCard as="li" className="rounded-lg border border-ink/10 bg-white p-5">
              <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-md bg-violet/25">
                <GmailIcon size={18} className="text-[#EA4335]" />
              </span>
              <p className="mt-3 text-xs font-semibold tracking-wider text-ink/50 uppercase">
                Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-1 block font-medium break-all text-ink underline decoration-violet decoration-2 underline-offset-4 hover:text-violet"
              >
                {contact.email}
              </a>
            </TiltCard>
            <TiltCard as="li" className="rounded-lg border border-ink/10 bg-white p-5">
              <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-md bg-mint/30">
                <WhatsAppIcon size={18} className="text-[#128C7E]" />
              </span>
              <p className="mt-3 text-xs font-semibold tracking-wider text-ink/50 uppercase">
                WhatsApp
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block font-medium text-ink underline decoration-mint decoration-2 underline-offset-4 hover:text-violet"
              >
                {contact.whatsappDisplay}
              </a>
            </TiltCard>
          </ul>
        </div>

        {/* Real inquiry form — pre-filled handoff to WhatsApp / email */}
        <form
          id="demo-form"
          data-reveal
          className="rounded-lg border border-ink/10 bg-white p-6 shadow-[var(--shadow-card)]"
          onSubmit={(e) => e.preventDefault()}
          aria-describedby="form-note"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold">
              Project inquiry
            </h3>
            <span className="rounded-full bg-mint/30 px-3 py-1 text-[11px] font-semibold tracking-wide text-ink uppercase">
              Replies within 1 day
            </span>
          </div>

          <div className="mt-6 grid gap-5">
            <div>
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-ink/15 bg-ivory/60 px-4 py-3 text-sm transition-colors focus:border-violet focus:bg-white"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-ink/15 bg-ivory/60 px-4 py-3 text-sm transition-colors focus:border-violet focus:bg-white"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium">
                What do you need?
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full resize-y rounded-md border border-ink/15 bg-ivory/60 px-4 py-3 text-sm transition-colors focus:border-violet focus:bg-white"
                placeholder="A website for my bakery, 10 social posts, a promo reel…"
              />
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={sendWhatsApp}
              disabled={!valid}
              className="btn bg-mint text-ink transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <WhatsAppIcon size={16} className="text-ink" />
              Send on WhatsApp
            </button>
            <button
              type="button"
              onClick={sendEmail}
              disabled={!valid}
              className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <GmailIcon size={16} className="text-[#EA4335]" />
              Send via Email
            </button>
          </div>

          <p id="form-note" className="mt-3 text-xs leading-relaxed text-ink/55">
            Both buttons open WhatsApp or your email app with your name, email,
            and message already filled in — you review and press send there.
            Nothing is sent without your confirmation.
          </p>
        </form>
      </div>
    </section>
  );
}
