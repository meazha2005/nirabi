"use client";

import { useState, type ReactNode } from "react";
import { api } from "@/lib/api";
import { siteConfig } from "@/data/siteConfig";
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ArrowUpRight,
  User,
  Coins,
  Home,
  Calendar,
  Target,
  FileText,
  Check,
  type LucideIcon,
} from "lucide-react";

const INDIAN_PHONE_RE = /^(\+91[-\s]?)?[6-9]\d{9}$/;

const BUDGET_OPTIONS = [
  "₹ 2,50,000 – 4,00,000",
  "₹ 4,00,000 – 6,00,000",
  "₹ 6,00,000 – 8,00,000",
  "₹ 8,00,000 and above",
] as const;

const SITE_STAGE_OPTIONS = [
  "New Construction (Ongoing)",
  "Completed",
  "Renovation Project",
] as const;

type FormState = {
  name: string;
  phone: string;
  email: string;
  address: string;
  location: string;
  budget: string;
  site_stage: string;
  start_date: string;
  completion_date: string;
  requirements: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  address: "",
  location: "",
  budget: "",
  site_stage: "",
  start_date: "",
  completion_date: "",
  requirements: "",
};

function FormFieldRow({
  icon: Icon,
  label,
  required,
  children,
}: {
  icon: LucideIcon;
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="px-5 py-4 sm:px-7 sm:py-5">
      <div className="grid gap-3 sm:grid-cols-12 sm:items-start sm:gap-4">
        <div className="flex items-center gap-3.5 sm:col-span-5 sm:pt-1.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
            <Icon size={16} />
          </div>
          <div className="flex flex-1 items-center justify-between gap-2 text-xs font-medium text-ivory/90 sm:text-[13px]">
            <span>
              {label}
              {required && <span className="ml-1 text-gold">*</span>}
            </span>
            <span className="hidden text-ivory/40 sm:inline">:</span>
          </div>
        </div>
        <div className="sm:col-span-7">{children}</div>
      </div>
    </div>
  );
}

function CheckboxSelectorGroup({
  options,
  value,
  onChange,
  ariaLabel,
  columns = "sm:grid-cols-2",
}: {
  options: readonly string[];
  value: string;
  onChange: (next: string) => void;
  ariaLabel: string;
  columns?: string;
}) {
  return (
    <div role="radiogroup" aria-label={ariaLabel} className={`grid grid-cols-1 gap-2.5 ${columns}`}>
      {options.map((option) => {
        const selected = value === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(selected ? "" : option)}
            className={`group flex items-center gap-3 rounded-sm border px-3 py-2.5 text-left text-xs transition-all ${
              selected
                ? "border-gold/70 bg-gold/10 text-gold"
                : "border-white/10 bg-[#141413] text-ivory/80 hover:border-gold/40 hover:text-ivory"
            }`}
          >
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border transition-colors ${
                selected
                  ? "border-[#F2DFB5] bg-[#F2DFB5] text-[#080808]"
                  : "border-gold/40 bg-[#0C0C0B] group-hover:border-gold"
              }`}
            >
              {selected && <Check size={11} strokeWidth={3} />}
            </span>
            <span className="leading-snug">{option}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const update =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const setField = (key: keyof FormState) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.phone.trim()) next.phone = "Mobile number is required.";
    else if (!INDIAN_PHONE_RE.test(form.phone.replace(/\s/g, ""))) {
      next.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (form.start_date && form.completion_date && form.completion_date < form.start_date) {
      next.completion_date = "Completion date cannot be earlier than start date.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      await api.createLead({ ...form, source: "Contact Inquiry Sheet" });
      setStatus("sent");
      setForm(initialState);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="relative min-h-screen bg-[#080808] pb-24 pt-36 lg:pt-44">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Page Top Heading */}
        <div className="border-b border-white/10 pb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold font-semibold">
            Get In Touch
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl text-ivory sm:text-5xl lg:text-6xl">
            Book your free design consultation.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/80">
            Tell us about your house or apartment, your timeline, and your requirements. We will contact you within 24 hours to schedule a free site visit or discussion.
          </p>
        </div>

        {/* Two-Column Form & Studio Info */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          
          {/* Left Column: Studio Information */}
          <div className="space-y-8 lg:col-span-5">
            <div className="border border-white/10 bg-[#0C0C0B] p-8">
              <span className="font-mono text-[10px] uppercase tracking-wider text-gold font-medium">Contact Details</span>
              <div className="mt-6 space-y-4 text-xs">
                <div>
                  <span className="font-mono text-[10px] uppercase text-ivory/50 block">Call Directly</span>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="mt-1 flex items-center gap-2.5 text-base font-display text-ivory hover:text-gold transition-colors"
                  >
                    <Phone size={16} className="text-gold" />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <span className="font-mono text-[10px] uppercase text-ivory/50 block">WhatsApp Support</span>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp}?text=Hello%20NIRABI%20Design%20Studio`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex items-center gap-2.5 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <span>Chat on WhatsApp ({siteConfig.contact.phoneDisplay})</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <span className="font-mono text-[10px] uppercase text-ivory/50 block">Email Us</span>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-1 flex items-center gap-2.5 text-sm text-ivory hover:text-gold transition-colors break-all"
                  >
                    <Mail size={16} className="text-gold" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <span className="font-mono text-[10px] uppercase text-ivory/50 block">Studio Address</span>
                  <div className="mt-1 flex items-start gap-2.5 text-xs text-ivory/80 leading-relaxed">
                    <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>23, Medavakkam Main road, Balaji Nagar, Puzhuthivakkam, Nanganallur, Chennai 600061</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <span className="font-mono text-[10px] uppercase text-ivory/50 block">Working Hours</span>
                  <div className="mt-1 text-xs text-ivory/70 leading-relaxed">
                    All Days (Including Sunday): 9:30 AM – 7:30 PM<br />
                    Thursdays: By Prior Appointment
                  </div>
                </div>
              </div>
            </div>

            {/* Dark Styled Map View */}
            <div className="h-64 w-full overflow-hidden border border-white/10 bg-[#121211]">
              <iframe
                title="NIRABI DESIGN STUDIO Nanganallur Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242.99912500883977!2d80.1913021162415!3d12.972747122193365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525de3bee9a6ef%3A0xba86cdec7a98f2f4!2sAlif%20Biriyani%20Malaysian%20Variety%20Parotta!5e0!3m2!1sen!2sin!4v1796397775168!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(1.1) brightness(0.9)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          {/* Right Column: Structured Two-Card Inquiry Form */}
          <div className="lg:col-span-7">
            {status === "sent" ? (
              <div className="rounded-md border border-gold/40 bg-[#0C0C0B] p-8 sm:p-12 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <CheckCircle2 size={24} />
                </div>
                <h2 className="font-display text-2xl text-ivory">Thank You! Details Received</h2>
                <p className="text-xs leading-relaxed text-ivory/80 max-w-md mx-auto">
                  We have received your contact and project details. Our design team will review your requirements and contact you within 24 hours.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-4 border border-gold bg-[#F2DFB5] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#080808] hover:bg-gold-light transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-6">
                {status === "error" && (
                  <div className="rounded-sm border border-red-500/30 bg-red-950/20 p-4 text-xs text-red-300">
                    An error occurred while sending your inquiry. Please call us directly at {siteConfig.contact.phoneDisplay}.
                  </div>
                )}

                {/* CARD 1: CONTACT DETAILS */}
                <div className="overflow-hidden rounded-md border border-gold/25 bg-[#0C0C0B] shadow-xl">
                  <div className="bg-[#F2DFB5] px-5 py-3.5 sm:px-7">
                    <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#080808]">
                      Contact Details
                    </h2>
                  </div>

                  <div className="divide-y divide-white/10">
                    <FormFieldRow icon={User} label="Full Name" required>
                      <input
                        type="text"
                        value={form.name}
                        onChange={update("name")}
                        placeholder="e.g. Ramesh Sundaram"
                        className="w-full rounded-sm border border-white/15 bg-[#141413] px-3.5 py-2.5 text-xs text-ivory placeholder-ivory/35 focus:border-gold focus:outline-none"
                      />
                      {errors.name && (
                        <span className="mt-1 block text-[11px] text-amber-400">{errors.name}</span>
                      )}
                    </FormFieldRow>

                    <FormFieldRow icon={Phone} label="Mobile Number" required>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={update("phone")}
                        placeholder="e.g. 93605 26109"
                        className="w-full rounded-sm border border-white/15 bg-[#141413] px-3.5 py-2.5 text-xs text-ivory placeholder-ivory/35 focus:border-gold focus:outline-none"
                      />
                      {errors.phone && (
                        <span className="mt-1 block text-[11px] text-amber-400">{errors.phone}</span>
                      )}
                    </FormFieldRow>

                    <FormFieldRow icon={Mail} label="Email Address">
                      <input
                        type="email"
                        value={form.email}
                        onChange={update("email")}
                        placeholder="name@domain.com (Optional)"
                        className="w-full rounded-sm border border-white/15 bg-[#141413] px-3.5 py-2.5 text-xs text-ivory placeholder-ivory/35 focus:border-gold focus:outline-none"
                      />
                      {errors.email && (
                        <span className="mt-1 block text-[11px] text-amber-400">{errors.email}</span>
                      )}
                    </FormFieldRow>

                    <FormFieldRow icon={MapPin} label="Address">
                      <textarea
                        rows={2}
                        value={form.address}
                        onChange={update("address")}
                        placeholder="Enter your residential or correspondence address..."
                        className="w-full rounded-sm border border-white/15 bg-[#141413] px-3.5 py-2.5 text-xs text-ivory placeholder-ivory/35 focus:border-gold focus:outline-none"
                      />
                    </FormFieldRow>
                  </div>
                </div>

                {/* CARD 2: PROJECT DETAILS */}
                <div className="overflow-hidden rounded-md border border-gold/25 bg-[#0C0C0B] shadow-xl">
                  <div className="bg-[#F2DFB5] px-5 py-3.5 sm:px-7">
                    <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#080808]">
                      Project Details
                    </h2>
                  </div>

                  <div className="divide-y divide-white/10">
                    <FormFieldRow icon={MapPin} label="Site Location">
                      <input
                        type="text"
                        value={form.location}
                        onChange={update("location")}
                        placeholder="e.g. Nanganallur / Madipakkam / OMR / Anna Nagar"
                        className="w-full rounded-sm border border-white/15 bg-[#141413] px-3.5 py-2.5 text-xs text-ivory placeholder-ivory/35 focus:border-gold focus:outline-none"
                      />
                    </FormFieldRow>

                    <FormFieldRow icon={Coins} label="Estimated Budget">
                      <CheckboxSelectorGroup
                        ariaLabel="Estimated Budget"
                        options={BUDGET_OPTIONS}
                        value={form.budget}
                        onChange={setField("budget")}
                      />
                    </FormFieldRow>

                    <FormFieldRow icon={Home} label="Current Site Stage">
                      <CheckboxSelectorGroup
                        ariaLabel="Current Site Stage"
                        options={SITE_STAGE_OPTIONS}
                        value={form.site_stage}
                        onChange={setField("site_stage")}
                      />
                    </FormFieldRow>

                    <FormFieldRow icon={Calendar} label="Expected Project Start Date">
                      <input
                        type="date"
                        value={form.start_date}
                        onChange={update("start_date")}
                        className="w-full rounded-sm border border-white/15 bg-[#141413] px-3.5 py-2.5 text-xs text-ivory [color-scheme:dark] focus:border-gold focus:outline-none"
                      />
                    </FormFieldRow>

                    <FormFieldRow icon={Target} label="Expected Project Completion / Deadline">
                      <input
                        type="date"
                        value={form.completion_date}
                        min={form.start_date || undefined}
                        onChange={update("completion_date")}
                        className="w-full rounded-sm border border-white/15 bg-[#141413] px-3.5 py-2.5 text-xs text-ivory [color-scheme:dark] focus:border-gold focus:outline-none"
                      />
                      {errors.completion_date && (
                        <span className="mt-1 block text-[11px] text-amber-400">
                          {errors.completion_date}
                        </span>
                      )}
                    </FormFieldRow>

                    <FormFieldRow icon={FileText} label="Additional Requirements / Preferences">
                      <textarea
                        rows={3}
                        value={form.requirements}
                        onChange={update("requirements")}
                        placeholder="Share room details (e.g. 2BHK/3BHK), modular kitchen/wardrobe needs, style preferences, or any other notes..."
                        className="w-full rounded-sm border border-white/15 bg-[#141413] px-3.5 py-2.5 text-xs text-ivory placeholder-ivory/35 focus:border-gold focus:outline-none"
                      />
                    </FormFieldRow>
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#F2DFB5] bg-[#F2DFB5] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#080808] shadow-lg transition-all hover:bg-gold-light disabled:opacity-50"
                >
                  <span>{status === "sending" ? "Submitting Inquiry..." : "Submit Inquiry Details"}</span>
                  <ArrowUpRight size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
