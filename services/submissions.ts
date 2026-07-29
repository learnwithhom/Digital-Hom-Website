/** Database adapter boundary. Swap these functions for Prisma/Supabase/Mongo implementations. */
export type Submission = Record<string, string | undefined>;
export async function saveSubmission(kind: "contact" | "booking" | "newsletter", payload: Submission) { console.info(`[${kind}] submission received`, { email: payload.email, timestamp: new Date().toISOString() }); return { id: crypto.randomUUID() }; }
