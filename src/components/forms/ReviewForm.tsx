"use client";

import { useState, FormEvent } from "react";
import { Star, CheckCircle2, AlertCircle, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";

export function ReviewForm() {
  const [customerName, setCustomerName] = useState("");
  const [rating, setRating] = useState(5);
  const [projectCategory, setProjectCategory] = useState("Resort Construction");
  const [projectLocation, setProjectLocation] = useState("Rishikesh");
  const [feedback, setFeedback] = useState("");
  const [photoNote, setPhotoNote] = useState("");
  const [consentToPublish, setConsentToPublish] = useState(false);

  const [status, setStatus] = useState<"idle" | "submitted" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [whatsappHref, setWhatsappHref] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMessage("");

    if (customerName.trim().length < 2) {
      setStatus("error");
      setErrorMessage("Please enter your name.");
      return;
    }

    if (feedback.trim().length < 15) {
      setStatus("error");
      setErrorMessage("Please share at least 15 characters about your project experience.");
      return;
    }

    if (!consentToPublish) {
      setStatus("error");
      setErrorMessage("Please confirm consent to review and publish your feedback.");
      return;
    }

    const lines = [
      `Hello Navya Construction (${BUSINESS.representative}),`,
      `I would like to share client project feedback:`,
      ``,
      `*Client Name:* ${customerName.trim()}`,
      `*Rating:* ${rating} / 5 Stars`,
      `*Project Category:* ${projectCategory}`,
      `*Location:* ${projectLocation}`,
      photoNote.trim() ? `*Photo Note:* ${photoNote.trim()}` : null,
      `*Consent to Publish:* Yes (subject to verification)`,
      `*Feedback:* ${feedback.trim()}`,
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
          Thank You for Your Feedback
        </h3>
        <p className="text-sm text-[#182638] mb-5">
          Your feedback has been prepared for WhatsApp delivery to{" "}
          {BUSINESS.representative}. Submitted feedback is verified before being
          published as a client testimonial.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#071D38] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B2748]"
          >
            <MessageCircle className="h-4 w-4 text-[#F0C66B]" />
            Send Feedback on WhatsApp
          </a>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 rounded-md border border-[#071D38]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#071D38] hover:bg-[#F8F5EC]"
          >
            <Phone className="h-4 w-4 text-[#D9A62E]" />
            Call {BUSINESS.phoneDisplay}
          </a>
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

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-2">
          Overall Rating *
        </label>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              aria-label={`Rate ${star} out of 5 stars`}
              className="p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A62E] rounded cursor-pointer"
            >
              <Star
                className={`h-7 w-7 transition-colors ${
                  star <= rating
                    ? "fill-[#D9A62E] text-[#D9A62E]"
                    : "text-[#E5E0D3]"
                }`}
              />
            </button>
          ))}
          <span className="ml-2 text-sm font-semibold text-[#071D38]">
            {rating} / 5
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="review-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="review-name"
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-md border border-[#E5E0D3] bg-white px-3.5 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="review-location"
            className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5"
          >
            Project Location *
          </label>
          <select
            id="review-location"
            value={projectLocation}
            onChange={(e) => setProjectLocation(e.target.value)}
            className="w-full rounded-md border border-[#E5E0D3] bg-white px-3.5 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none"
          >
            <option value="Haridwar">Haridwar</option>
            <option value="Rishikesh">Rishikesh</option>
            <option value="Dehradun">Dehradun</option>
            <option value="Other Uttarakhand Location">Other Uttarakhand Location</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="review-category"
            className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5"
          >
            Project Category *
          </label>
          <select
            id="review-category"
            value={projectCategory}
            onChange={(e) => setProjectCategory(e.target.value)}
            className="w-full rounded-md border border-[#E5E0D3] bg-white px-3.5 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none"
          >
            <option value="Resort Construction">Resort Construction</option>
            <option value="Hotel Construction">Hotel Construction</option>
            <option value="Residential Construction">Residential Construction</option>
            <option value="Commercial Construction">Commercial Construction</option>
            <option value="Civil Construction Work">Civil Construction Work</option>
            <option value="Renovation and Repair">Renovation and Repair</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="review-photo"
            className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5"
          >
            Project Photo Reference (Optional)
          </label>
          <input
            id="review-photo"
            type="text"
            value={photoNote}
            onChange={(e) => setPhotoNote(e.target.value)}
            placeholder="Optional photo note (you can attach on WhatsApp)"
            className="w-full rounded-md border border-[#E5E0D3] bg-white px-3.5 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="review-feedback"
          className="block text-xs font-semibold uppercase tracking-wider text-[#071D38] mb-1.5"
        >
          Your Feedback *
        </label>
        <textarea
          id="review-feedback"
          required
          rows={4}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Share your experience regarding planning, civil work quality, communication, or handover..."
          className="w-full rounded-md border border-[#E5E0D3] bg-white px-3.5 py-2.5 text-sm text-[#182638] focus:border-[#D9A62E] focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#687586] cursor-pointer">
        <input
          type="checkbox"
          checked={consentToPublish}
          onChange={(e) => setConsentToPublish(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#E5E0D3] text-[#071D38] focus:ring-[#D9A62E]"
        />
        <span>
          I confirm this feedback reflects my genuine experience and consent to
          Navya Construction publishing my name, project category, location, and
          comments after verification.
        </span>
      </label>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#071D38] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0B2748] transition-colors cursor-pointer"
      >
        <MessageCircle className="h-4 w-4 text-[#F0C66B]" />
        Send Feedback via WhatsApp
      </button>
    </form>
  );
}
