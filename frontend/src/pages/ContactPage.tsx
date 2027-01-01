import React, { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";
import { useSite } from "../context/SiteContext";
import { chApi, extractApiError } from "../services/api";
import { SEOHead } from "../components/common/SEOHead";
import { Button } from "../components/ui/Button";
import { CHWatermark } from "../components/ui/CHWatermark";

export const ContactPage: React.FC = () => {
  const { config } = useSite();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState<
    "general" | "academic" | "creative_it" | "campus"
  >("general");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [sentMessage, setSentMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (subject.trim().length < 3) {
      setErrorMsg("Please enter a brief subject.");
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg("Please enter a message of at least 10 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await chApi.submitContactEnquiry({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        department,
        subject: subject.trim(),
        message: message.trim(),
        website_url: websiteUrl,
      });
      setSentMessage(res.message);
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setErrorMsg(extractApiError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = config.whatsapp_number
    ? `https://wa.me/${config.whatsapp_number.replace(/\D/g, "")}`
    : "";

  const inputClass =
    "w-full rounded-xl border border-ink-200 bg-aqua-mist/40 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:bg-white focus:border-teal focus:ring-2 focus:ring-aqua-pill/50 focus:outline-none transition-all";
  const labelClass = "block font-display text-xs font-semibold text-forest mb-2";

  return (
    <>
      <SEOHead
        title="Contact & Dhaka Campus Location"
        description="Contact Cerebral Heights at Rasulpur R/A, Dhonia, Dhaka, Bangladesh for Academic Education and IT Training enquiries."
      />

      {/* Masthead */}
      <section className="relative overflow-hidden border-b border-aqua-border/70 bg-brand-wash py-16 lg:py-24">
        <CHWatermark
          variant="light"
          className="absolute right-8 top-8 w-80 sm:w-[420px]"
        />
        <div className="ch-container relative z-10 space-y-6">
          <span className="ch-pill">
            Direct Contact · Dhaka Campus
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tightest">
                <span className="text-forest">Visit or Message</span>{" "}
                <span className="text-ink-900">Cerebral Heights.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                Our campus is located in Rasulpur R/A, Dhonia, Dhaka. Reach out to schedule an academic discussion, enquire about IT Training, or plan a campus visit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details + Direct Message Form */}
      <section className="py-16 lg:py-24 bg-white border-b border-aqua-border/70">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 5 Cols: Deep Forest Brand Campus Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-forest-gradient text-white p-8 sm:p-10 shadow-brand-lg space-y-6">
              <CHWatermark
                variant="dark"
                className="absolute -right-8 -bottom-8 w-56 opacity-45"
              />
              <div className="relative z-10 space-y-6">
                <div className="space-y-2.5">
                  <span className="ch-pill">Campus Address</span>
                  <p className="font-display text-xl font-bold flex items-start gap-3 pt-1">
                    <MapPin className="h-5 w-5 text-aqua-pill shrink-0 mt-1" />
                    <span>{config.address}</span>
                  </p>
                  {config.google_maps_link && (
                    <a
                      href={config.google_maps_link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 pl-8 font-display text-xs font-bold uppercase tracking-wider text-aqua-pill hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <div className="border-t border-white/15 pt-5 space-y-3 text-sm">
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-aqua-pill block">
                    Electronic Mail
                  </span>
                  {config.email_primary && (
                    <p className="flex items-center gap-3 text-white/90">
                      <Mail className="h-4 w-4 shrink-0 text-aqua-pill" />
                      <a href={`mailto:${config.email_primary}`} className="hover:underline">
                        {config.email_primary}
                      </a>
                    </p>
                  )}
                  {config.email_admissions && (
                    <p className="flex items-center gap-3 text-white/90">
                      <Mail className="h-4 w-4 shrink-0 text-aqua-pill" />
                      <a href={`mailto:${config.email_admissions}`} className="hover:underline">
                        {config.email_admissions}
                      </a>
                    </p>
                  )}
                </div>

                {config.phone_primary && (
                  <div className="border-t border-white/15 pt-5 space-y-2 text-sm">
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-aqua-pill block">
                      Telephone
                    </span>
                    <p className="flex items-center gap-3 text-white/90">
                      <Phone className="h-4 w-4 shrink-0 text-aqua-pill" />
                      <a href={`tel:${config.phone_primary}`} className="hover:underline">
                        {config.phone_primary}
                      </a>
                    </p>
                  </div>
                )}

                <div className="border-t border-white/15 pt-5 space-y-2 text-sm">
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-aqua-pill block">
                    Opening Hours
                  </span>
                  <p className="flex items-start gap-3 text-white/85">
                    <Clock className="h-4 w-4 shrink-0 mt-0.5 text-aqua-pill" />
                    <span>{config.opening_hours}</span>
                  </p>
                </div>

                {whatsappHref && (
                  <div className="border-t border-white/15 pt-5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full bg-aqua-pill text-forest-950 px-5 py-3 text-xs font-display font-bold hover:bg-white transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Message via WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Contact Form */}
          <div className="lg:col-span-7 rounded-3xl border border-aqua-border bg-white p-6 sm:p-10 shadow-brand-lg">
            {sentMessage ? (
              <div className="rounded-2xl bg-aqua-mist border border-aqua-border p-8 space-y-5">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-6 w-6 text-teal" />
                  <span className="ch-pill">Message Received</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-ink-900">
                  Thank you for writing to Cerebral Heights.
                </h2>
                <p className="text-sm text-ink-600">{sentMessage}</p>
                <Button
                  onClick={() => setSentMessage("")}
                  variant="outline"
                  size="sm"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-aqua-border/70 pb-4">
                  <span className="ch-pill-soft">Direct Message</span>
                  <h2 className="font-display text-2xl font-bold text-ink-900 mt-2">
                    Send an Institutional Enquiry
                  </h2>
                </div>

                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="cnt-name" className={labelClass}>
                      Your Name *
                    </label>
                    <input
                      id="cnt-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-email" className={labelClass}>
                      Email Address *
                    </label>
                    <input
                      id="cnt-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-phone" className={labelClass}>
                      Phone Number
                    </label>
                    <input
                      id="cnt-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1XXX-XXXXXX"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-dept" className={labelClass}>
                      Desk / Department
                    </label>
                    <select
                      id="cnt-dept"
                      value={department}
                      onChange={(e) =>
                        setDepartment(
                          e.target.value as
                            | "general"
                            | "academic"
                            | "creative_it"
                            | "campus"
                        )
                      }
                      className={inputClass}
                    >
                      <option value="general">General Institutional Enquiry</option>
                      <option value="academic">Academic Education Desk</option>
                      <option value="creative_it">IT Training Desk</option>
                      <option value="campus">Campus Visit Appointment</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="cnt-subject" className={labelClass}>
                    Subject *
                  </label>
                  <input
                    id="cnt-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="How can we assist you?"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="cnt-message" className={labelClass}>
                    Message *
                  </label>
                  <textarea
                    id="cnt-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className={inputClass}
                  />
                </div>

                {errorMsg && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-forest/30 bg-aqua-soft px-4 py-3 text-xs text-forest-900">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-teal" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="forest"
                  size="lg"
                  arrow="up-right"
                  disabled={submitting}
                >
                  {submitting ? "Sending Message..." : "Send Message"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="bg-brand-wash py-16 lg:py-20">
        <div className="ch-container space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="ch-pill-soft">Campus Map</span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                Rasulpur R/A, <span className="text-forest">Dhonia, Dhaka</span>
              </h2>
            </div>
            {config.google_maps_link && (
              <a
                href={config.google_maps_link}
                target="_blank"
                rel="noreferrer"
                className="font-display text-xs font-bold uppercase tracking-wider text-forest hover:underline"
              >
                Directions in Google Maps →
              </a>
            )}
          </div>
          <div className="rounded-3xl border border-aqua-border bg-white shadow-brand overflow-hidden h-[380px] sm:h-[440px]">
            <iframe
              title="Cerebral Heights Campus Map — Rasulpur R/A, Dhonia, Dhaka"
              src={config.google_maps_embed_url}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
};
