import { z } from "zod";
export const contactSchema = z.object({ name:z.string().min(2).max(100), email:z.string().email(), phone:z.string().max(40).optional(), subject:z.string().min(2).max(180), message:z.string().min(10).max(5000) });
export const bookingSchema = z.object({ name:z.string().min(2).max(100), email:z.string().email(), phone:z.string().max(40).optional(), business:z.string().min(2).max(180), country:z.string().max(100).optional(), service:z.string().min(2).max(120), preferredDate:z.string().optional(), budget:z.string().min(2).max(80), message:z.string().min(10).max(5000) });
export const newsletterSchema = z.object({email:z.string().email()});
