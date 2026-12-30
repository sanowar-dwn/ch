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

  return (
    <>
      <SEOHead
        title="Contact & Dhaka Campus Location"
        description="Contact Cerebral Heights at Rasulpur R/A, Dhonia, Dhaka, Bangladesh for Academic Education and IT Training enquiries."
      />

      {/* Masthead */}
      <section className="border-b border-black bg-white py-16 lg:py-24">
        <div className="ch-container space-y-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-mint" />
            <span className="ch-index-label text-black">
              Direct Contact · Dhaka Campus
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tightest">
                Visit or Message Cerebral Heights.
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
      <section className="py-16 lg:py-24 bg-white border-b border-black">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left 5 Cols: Institutional Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-black bg-ink-50 p-8 space-y-6">
              <div className="space-y-2">
                <span className="ch-index-label text-black">Campus Address</span>
                <p className="font-display text-xl font-semibold flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-black shrink-0 mt-1" />
                  <span>{config.address}</span>
                </p>
                {config.google_maps_link && (
                  <a
                    href={config.google_maps_link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 pl-8 font-mono text-xs uppercase tracking-wider text-black hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="border-t border-ink-200 pt-5 space-y-3 text-sm">
                <span className="ch-index-label block">Electronic Mail</span>
                {config.email_primary && (
                  <p className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0" />
                    <a href={`mailto:${config.email_primary}`} className="hover:underline">
                      {config.email_primary}
                    </a>
                  </p>
                )}
                {config.email_admissions && (
                  <p className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0" />
                    <a href={`mailto:${config.email_admissions}`} className="hover:underline">
                      {config.email_admissions}
                    </a>
                  </p>
                )}
              </div>

              {config.phone_primary && (
                <div className="border-t border-ink-200 pt-5 space-y-2 text-sm">
                  <span className="ch-index-label block">Telephone</span>
                  <p className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0" />
                    <a href={`tel:${config.phone_primary}`} className="hover:underline">
                      {config.phone_primary}
                    </a>
                  </p>
                </div>
              )}

              <div className="border-t border-ink-200 pt-5 space-y-2 text-sm">
                <span className="ch-index-label block">Opening Hours</span>
                <p className="flex items-start gap-3 text-ink-700">
                  <Clock className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{config.opening_hours}</span>
                </p>
              </div>

              {whatsappHref && (
                <div className="border-t border-ink-200 pt-5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 bg-black text-white px-5 py-3 text-xs font-display font-medium hover:bg-mint hover:text-black transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message via WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right 7 Cols: Contact Form */}
          <div className="lg:col-span-7 border border-black p-6 sm:p-10">
            {sentMessage ? (
              <div className="bg-ink-50 border border-black p-8 space-y-5">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-6 w-6 text-mint" />
                  <span className="font-mono text-xs uppercase tracking-index text-ink-500">
                    Message Received
                  </span>
                </div>
                <h2 className="font-display text-2xl font-semibold">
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
                <div className="border-b border-ink-150 pb-4">
                  <span className="ch-index-label text-black">Direct Message</span>
                  <h2 className="font-display text-2xl font-semibold mt-1">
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
                    <label htmlFor="cnt-name" className="block font-mono text-[11px] uppercase tracking-index text-ink-600 mb-2">
                      Your Name *
                    </label>
                    <input
                      id="cnt-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full border border-ink-200 px-4 py-3 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-email" className="block font-mono text-[11px] uppercase tracking-index text-ink-600 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="cnt-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full border border-ink-200 px-4 py-3 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-phone" className="block font-mono text-[11px] uppercase tracking-index text-ink-600 mb-2">
                      Phone Number
                    </label>
                    <input
                      id="cnt-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1XXX-XXXXXX"
                      className="w-full border border-ink-200 px-4 py-3 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-dept" className="block font-mono text-[11px] uppercase tracking-index text-ink-600 mb-2">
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
                      className="w-full border border-ink-200 bg-white px-4 py-3 text-sm focus:border-black focus:outline-none"
                    >
                      <option value="general">General Institutional Enquiry</option>
                      <option value="academic">Academic Education Desk</option>
                      <option value="creative_it">IT Training Desk</option>
                      <option value="campus">Campus Visit Appointment</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="cnt-subject" className="block font-mono text-[11px] uppercase tracking-index text-ink-600 mb-2">
                    Subject *
                  </label>
                  <input
                    id="cnt-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="How can we assist you?"
                    className="w-full border border-ink-200 px-4 py-3 text-sm focus:border-black focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="cnt-message" className="block font-mono text-[11px] uppercase tracking-index text-ink-600 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="cnt-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="w-full border border-ink-200 px-4 py-3 text-sm focus:border-black focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <div className="flex items-start gap-2.5 border border-black bg-mint/15 px-4 py-3 text-xs text-black">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="mint"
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
      <section className="bg-ink-50 py-16">
        <div className="ch-container space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="ch-index-label mb-1">Campus Map</p>
              <h2 className="font-display text-2xl font-semibold">
                Rasulpur R/A, Dhonia, Dhaka, Bangladesh
              </h2>
            </div>
            {config.google_maps_link && (
              <a
                href={config.google_maps_link}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs uppercase tracking-wider text-black hover:underline"
              >
                Directions in Google Maps →
              </a>
            )}
          </div>
          <div className="border border-black bg-white overflow-hidden h-[380px] sm:h-[440px]">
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
