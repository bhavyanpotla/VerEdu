import type { Metadata } from "next";
import {
  Noto_Sans,
  Noto_Sans_Devanagari,
  Noto_Sans_Bengali,
  Noto_Sans_Gujarati,
  Noto_Sans_Kannada,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const latin = Noto_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-en", display: "swap" });
const dev = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600", "700"], variable: "--f-hi", display: "swap" });
const ben = Noto_Sans_Bengali({ subsets: ["bengali"], weight: ["400", "500", "600", "700"], variable: "--f-bn", display: "swap" });
const guj = Noto_Sans_Gujarati({ subsets: ["gujarati"], weight: ["400", "500", "600", "700"], variable: "--f-gu", display: "swap" });
const kan = Noto_Sans_Kannada({ subsets: ["kannada"], weight: ["400", "500", "600", "700"], variable: "--f-kn", display: "swap" });
const tam = Noto_Sans_Tamil({ subsets: ["tamil"], weight: ["400", "500", "600", "700"], variable: "--f-ta", display: "swap" });
const tel = Noto_Sans_Telugu({ subsets: ["telugu"], weight: ["400", "500", "600", "700"], variable: "--f-te", display: "swap" });

export const metadata: Metadata = {
  title: "Vernacular Education | Learn in Your Language",
  description:
    "An AI-powered multilingual education platform helping students learn, translate, and understand concepts in their mother tongue.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const vars = [latin, dev, ben, guj, kan, tam, tel].map((f) => f.variable).join(" ");
  return (
    <html lang="en">
      <body
        className={`${vars} min-h-screen bg-slate-50 text-slate-900 antialiased`}
        style={{
          fontFamily:
            "var(--f-en), var(--f-hi), var(--f-bn), var(--f-gu), var(--f-kn), var(--f-ta), var(--f-te), sans-serif",
        }}
      >
        <Navbar />
        <main className="min-h-[calc(100vh-72px)]">{children}</main>
      </body>
    </html>
  );
}