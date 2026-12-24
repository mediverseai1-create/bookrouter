import { z } from "zod";

export const qualificationSchema = z.object({
  summary: z.string(), fit: z.enum(["strong", "possible", "weak"]),
  nextStep: z.string(), questions: z.array(z.string()).max(4), risks: z.array(z.string()).max(3),
});
export type Qualification = z.infer<typeof qualificationSchema>;

export async function qualifyWithGemini(lead: { name: string; company?: string | null; size?: number | null; message?: string | null; source?: string | null; score: number; assignedTo?: string | null }): Promise<Qualification> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("AI analysis is temporarily unavailable");
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const prompt = `You help a revenue team. Review this inbound lead and return JSON with keys summary (max 2 sentences), fit (strong|possible|weak), nextStep, questions (up to 4 discovery questions), risks (up to 3). The numeric score ${lead.score}/100 was computed by deterministic rules; explain it, never change it or invent figures.\nLead: ${JSON.stringify(lead)}`;
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.3 } }),
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw new Error("AI analysis is temporarily unavailable. Try again shortly.");
  const data = await res.json();
  const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("AI returned no content");
  return qualificationSchema.parse(JSON.parse(text));
}
