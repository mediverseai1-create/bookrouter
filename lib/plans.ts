export type Plan = { id: string; name: string; price: number; blurb: string; link: string | null; seats: string; leads: number; ai: number; features: string[]; popular?: boolean };
export const plans: Plan[] = [
  { id: "free", name: "Free", price: 0, blurb: "Try routing with a small team.", link: null, seats: "2 seats", leads: 50, ai: 10, features: ["50 leads / month", "10 AI qualifications", "1 routing rule set", "Email support"] },
  { id: "starter", name: "Starter", price: 47, blurb: "For teams getting inbound under control.", link: "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", seats: "5 seats", leads: 500, ai: 100, features: ["500 leads / month", "100 AI qualifications", "Unlimited rules", "CSV export"] },
  { id: "growth", name: "Growth", price: 57, blurb: "More volume and deeper reporting.", link: "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", seats: "15 seats", leads: 2500, ai: 500, features: ["2,500 leads / month", "500 AI qualifications", "Funnel analytics", "Priority support"], popular: true },
  { id: "scale", name: "Scale", price: 97, blurb: "Full platform for busy revenue teams.", link: "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", seats: "30 seats", leads: 10000, ai: 2000, features: ["10,000 leads / month", "2,000 AI qualifications", "Advanced governance", "Dedicated contact"] },
];
export const planById = (id: string) => plans.find((p) => p.id === id) ?? plans[0];
