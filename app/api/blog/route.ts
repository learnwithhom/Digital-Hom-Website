import { NextResponse } from "next/server";
import { articles } from "@/lib/content";

/**
 * CMS read boundary. Replace this in-memory source with a CMS repository
 * (Sanity, Contentful, Prisma, etc.) without changing consumers.
 */
export async function GET() {
  return NextResponse.json({ data: articles, meta: { total: articles.length, source: "local" } });
}
