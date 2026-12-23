export interface ReviewConfig {
  /**
   * Set to true ONLY after the business confirms verified review statistics
   * and provides genuine third-party or verified customer review records.
   */
  hasVerifiedAggregateStats: boolean;
  verifiedRatingDisplay: string;
  verifiedCountDisplay: string;
  googleReviewUrl: string;
}

export interface CustomerFeedbackItem {
  id: string;
  customerName: string;
  projectCategory: string;
  projectLocation: string;
  rating: number;
  feedback: string;
  verificationStatus: "verified-client" | "customer-submitted" | "third-party";
  submittedAt: string;
}

export const REVIEW_CONFIG: ReviewConfig = {
  hasVerifiedAggregateStats: false,
  verifiedRatingDisplay: "Customer Feedback",
  verifiedCountDisplay: "Verified reviews will be published once confirmed",
  googleReviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL || "",
};

/**
 * Only genuine, verified customer testimonials should be added here.
 * Do not fabricate customer names, ratings, or quotes.
 */
export const VERIFIED_TESTIMONIALS: CustomerFeedbackItem[] = [];
