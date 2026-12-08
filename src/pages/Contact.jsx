import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Info, Mail, Phone, Send } from "lucide-react";
import { EMAIL } from "../data/site";
import { Card, IconBadge, PageHeader, Section } from "../components/ui";

const field =
  "mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const contacts = [
  {
    name: "Baskar",
    phone: "+91 63699 16856",
    link: "tel:+916369916856",
  },
  {
    name: "Hari Babu",
    phone: "+91 88384 81133",
    link: "tel:+918838481133",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    details: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const update = (e) => {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({ type: "", message: "" });

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus({
        type: "error",
        message: "Email service is not configured. Please try again later.",
      });
      return;
    }

    setLoading(true);

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          title: form.subject,
          message: form.details,
        },
        {
          publicKey: PUBLIC_KEY,
        },
      );

      setStatus({
        type: "success",
        message:
          "Your enquiry has been sent successfully! We will contact you soon.",
      });

      setForm({
        name: "",
        email: "",
        subject: "",
        details: "",
      });
    } catch (error) {
      console.error("EmailJS error:", error);

      setStatus({
        type: "error",
        message: "Something went wrong. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-[72px] lg:scroll-mt-20">
      <PageHeader
        badge="Contact"
        title="Let's talk about your project"
        text="Share a few details and we will reply by email."
      />

      <Section className="pt-6 lg:pt-8">
        <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8 lg:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Name
                <input
                  className={field}
                  name="name"
                  value={form.name}
                  onChange={update}
                  required
                  autoComplete="name"
                  placeholder="Your name"
                />
              </label>

              <label className="text-sm font-medium">
                Email
                <input
                  className={field}
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={update}
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                />
              </label>
            </div>

            <label className="mt-5 block text-sm font-medium">
              Subject
              <input
                className={field}
                name="subject"
                value={form.subject}
                onChange={update}
                required
                placeholder="What is this about?"
              />
            </label>

            <label className="mt-5 block text-sm font-medium">
              Project details
              <textarea
                className={`${field} min-h-44 resize-y resize-none`}
                name="details"
                value={form.details}
                onChange={update}
                required
                placeholder="Tell us what you want to build, who it is for and any deadlines."
              />
            </label>

            {status.message && (
              <p
                role="status"
                aria-live="polite"
                className={`mt-5 rounded-xl p-3 text-sm ${
                  status.type === "success"
                    ? "bg-green-500/10 text-green-600"
                    : "bg-red-500/10 text-red-600"
                }`}
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-[0.9375rem] font-semibold text-on-brand transition-colors hover:bg-brand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={16} aria-hidden="true" />
              {loading ? "Sending..." : "Send project details"}
            </button>

            <p className="mt-5 flex gap-2 text-xs leading-relaxed text-muted">
              <Info size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
              Your project enquiry will be sent directly to our team.
            </p>
          </form>

          <aside className="flex flex-col gap-5">
            <Card natural>
              <IconBadge icon={Mail} />
              <h2 className="mt-4 font-display text-xl font-bold">
                Business email
              </h2>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-2 block break-all text-base text-brand-light hover:text-ink"
              >
                {EMAIL}
              </a>
            </Card>

            <Card natural>
              <IconBadge icon={Phone} />
              <h2 className="mt-4 font-display text-xl font-bold">
                Business contact
              </h2>

              <div className="mt-4 space-y-4">
                {contacts.map((contact) => (
                  <div key={contact.name}>
                    <p className="text-sm text-muted">{contact.name}</p>
                    <a
                      href={contact.link}
                      className="mt-1 inline-flex items-center gap-2 text-base font-medium text-brand-light transition-colors hover:text-ink"
                    >
                      <Phone size={15} aria-hidden="true" />
                      {contact.phone}
                    </a>
                  </div>
                ))}
              </div>
            </Card>

            <Card natural>
              <h2 className="font-display text-xl font-bold">
                What to include
              </h2>
              <ul className="mt-4 space-y-2.5 text-base text-muted">
                {[
                  "What you want to build",
                  "Who will use your application or website",
                  "Your expected timeline or budget range",
                  "Links to reference websites or examples you like",
                ].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
                    />
                    {t}
                  </li>
                ))}
              </ul>
            </Card>
          </aside>
        </div>
      </Section>
    </section>
  );
}
