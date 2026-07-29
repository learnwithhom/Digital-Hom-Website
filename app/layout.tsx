import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://homnathsharma.com"), title: { default: "Hom Nath Sharma | AI Marketing Expert & Consultant", template: "%s | Hom Nath Sharma" }, description: "AI marketing, automation and growth strategy for ambitious businesses.", keywords: ["AI marketing expert", "marketing consultant Nepal", "AI automation", "digital marketing"], openGraph: { type: "website", locale: "en_US", siteName: "Hom Nath Sharma" }, twitter: { card: "summary_large_image" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={`${inter.variable} ${space.variable}`}><body><ScrollProgress /><Navbar /><main>{children}</main><Footer /></body></html>; }
