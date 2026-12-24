export type Plan = { id: string; name: string; price: number; blurb: string; link: string | null; seats: string; leads: number; ai: number; features: string[]; popular?: boolean };
const f = (leads: string, ai: string, seats: string) => [`${leads} leads per month`, `${ai} AI analyses per month`, `${seats} rep seats`, "Routing, meetings and analytics", "CSV export"];
export const plans: Plan[] = [
  { id: "free", name: "Free", price: 0, blurb: "Validate AI qualification with your first team.", link: null, seats: "2 seats", leads: 50, ai: 10, features: f("50", "10", "2") },
  { id: "starter", name: "Starter", price: 47, blurb: "Bring discipline to growing inbound demand.", link: "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", seats: "5 seats", leads: 500, ai: 100, features: f("500", "100", "5") },
  { id: "growth", name: "Growth", price: 57, blurb: "Scale qualification across a revenue team.", link: "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", seats: "15 seats", leads: 2500, ai: 500, features: f("2,500", "500", "15"), popular: true },
  { id: "scale", name: "Scale", price: 97, blurb: "Run high volume inbound with AI at the center.", link: "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", seats: "30 seats", leads: 10000, ai: 2000, features: f("10,000", "2,000", "30") },
];
export const planById = (id: string) => plans.find((p) => p.id === id) ?? plans[0];
