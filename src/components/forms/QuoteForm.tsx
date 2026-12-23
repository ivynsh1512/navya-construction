"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, AlertCircle, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";

interface QuoteFormProps {
  defaultProjectType?: string;
  defaultLocation?: string;
  compact?: boolean;
}

export function QuoteForm({
  defaultProjectType = "Resort Construction",
  defaultLocation = "Rishikesh",
  compact = false,
}: QuoteFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(defaultProjectType);
  const [projectLocation, setProjectLocation] = useState(defaultLocation);
  const [estimatedRequirements, setEstimatedRequirements] = useState("");
  const [preferredContact, setPreferredContact] = useState<"Phone" | "WhatsApp" | "Email">("WhatsApp");
  const [description, setDescription] = useState("");

  const [status, setStatus] = useState<"idle" | "submitted" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [whatsappHref, setWhatsappHref] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMessage("");

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedDesc = description.trim();

    if (trimmedName.length < 2) {
      setStatus("error");
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (!/^[+\d][\d\s-]{8,16}$/.test(trimmedPhone)) {
      setStatus("error");
      setErrorMessage("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    if (trimmedDesc.length < 10) {
      setStatus("error");
      setErrorMessage("Please provide a brief description of your project (at least 10 characters).");
      return;
    }

    const lines = [
      `Hello Navya Construction (${BUSINESS.representative}),`,
      `I would like to request a construction quote:`,
      ``,
      `*Name:* ${trimmedName}`,
      `*Phone:* ${trimmedPhone}`,
      email.trim() ? `*Email:* ${email.trim()}` : null,
      `*Project Type:* ${projectType}`,
      `*Location:* ${projectLocation}`,
      estimatedRequirements.trim() ? `*Scope / Size:* ${estimatedRequirements.trim()}` : null,
      `*Preferred Contact:* ${preferredContact}`,
      `*Project Details:* ${trimmedDesc}`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"));
    setWhatsappHref(url);
    setStatus("submitted");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (status === "submitted") {
    return (
      <div
        role="status"
        className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-6 text-center"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700 mb-3" />
        <h3 className="font-display text-2xl font-bold text-[#071D38] mb-2">
          Ready to Send on WhatsApp
        </h3>
        <p className="text-sm text-[#182638] mb-5">
          Your project enquiry has been formatted for {BUSINESS.representative} at{" "}
          {BUSINESS.name}. If WhatsApp did not open automatically, click below or
          call us directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#071D38] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B2748]"
          >
            <MessageCircle className="h-4 w-4 text-[#F0C66B]" />
            Open WhatsApp Enquiry
          </a>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 rounded-md bg-[#D9A62E] px-4 py-2.5 text-sm font-semibold text-[#071D38] hover:bg-[#F0C66B]"
          >
            <Phone className="h-4 w-4" />
            Call {BUSINESS.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-md border border-[#071D38]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#071D38] hover:bg-[#F8F5EC]"
          >
            Edit Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5">
            Full Name *
          </label>
          <input
            id="quote-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-md border border-[#E5E0D3] bg-white px-3.5 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none focus:ring-2 focus:ring-[#D9A62E]/25"
          />
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            id="quote-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-md border border-[#E5E0D3] bg-white px-3.5 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none focus:ring-2 focus:ring-[#D9A62E]/25"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-type" className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5">
            Project Type *
          </label>
          <select
            id="quote-type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="w-full rounded-md border border-[#E5E0D3] bg-white px-3.5 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none focus:ring-2 focus:ring-[#D9A62E]/25"
          >
            <option value="Resort Construction">Resort Construction</option>
            <option value="Hotel Construction">Hotel Construction</option>
            <option value="Residential Construction">Residential Construction</option>
            <option value="Commercial Construction">Commercial Construction</option>
            <option value="Civil Construction Work">Civil Construction Work</option>
            <option value="Renovation and Repair">Renovation and Repair</option>
            <option value="Guest House / Homestay Construction">Guest House / Homestay Construction</option>
            <option value="Turnkey Construction">Turnkey Construction</option>
          </select>
        </div>

        <div>
          <label htmlFor="quote-location" className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5">
            Project Location *
          </label>
          <select
            id="quote-location"
            value={projectLocation}
            onChange={(e) => setProjectLocation(e.target.value)}
            className="w-full rounded-md border border-[#E5E0D3] bg-white px-3.5 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none focus:ring-2 focus:ring-[#D9A62E]/25"
          >
            <option value="Haridwar">Haridwar, Uttarakhand</option>
            <option value="Rishikesh">Rishikesh, Uttarakhand</option>
            <option value="Dehradun">Dehradun, Uttarakhand</option>
            <option value="Nearby Uttarakhand Corridor">Other Nearby Uttarakhand Area</option>
          </select>
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="quote-email" className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5">
              Email Address (Optional)
            </label>
            <input
              id="quote-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-md border border-[#E5E0D3] bg-white px-3.5 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none focus:ring-2 focus:ring-[#D9A62E]/25"
            />
          </div>

          <div>
            <label htmlFor="quote-reqs" className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5">
              Plot Size / Estimated Scope (Optional)
            </label>
            <input
              id="quote-reqs"
              type="text"
              value={estimatedRequirements}
              onChange={(e) => setEstimatedRequirements(e.target.value)}
              placeholder="e.g., 2,500 sq ft, 12-room resort, G+2"
              className="w-full rounded-md border border-[#E5E0D3] bg-white px-3.5 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none focus:ring-2 focus:ring-[#D9A62E]/25"
            />
          </div>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5">
          Preferred Contact Method
        </label>
        <div className="flex flex-wrap gap-3">
          {(["WhatsApp", "Phone", "Email"] as const).map((method) => (
            <label
              key={method}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                preferredContact === method
                  ? "border-[#071D38] bg-[#071D38] text-white"
                  : "border-[#E5E0D3] bg-white text-[#182638] hover:bg-[#F8F5EC]"
              }`}
            >
              <input
                type="radio"
                name="preferredContact"
                value={method}
                checked={preferredContact === method}
                onChange={() => setPreferredContact(method)}
                className="sr-only"
              />
              {method}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="quote-description" className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5">
          Project Description *
        </label>
        <textarea
          id="quote-description"
          required
          rows={compact ? 3 : 4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us about your plot, number of floors/rooms, or renovation scope..."
          className="w-full rounded-md border border-[#E5E0D3] bg-white px-3.5 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none focus:ring-2 focus:ring-[#D9A62E]/25"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#071D38] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0B2748] transition-colors cursor-pointer"
        >
          <MessageCircle className="h-4 w-4 text-[#F0C66B]" aria-hidden="true" />
          Send Quote via WhatsApp
        </button>
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-[#071D38]/25 bg-white px-5 py-3.5 text-sm font-semibold text-[#071D38] hover:bg-[#F8F5EC] transition-colors"
        >
          <Phone className="h-4 w-4 text-[#D9A62E]" aria-hidden="true" />
          Call Now
        </a>
      </div>
    </form>
  );
}
