import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Suxus Menswear | Quality Fashion for Every Man",
  description:
    "Suxus Menswear offers high-quality, affordable menswear collections with store presence across Tamil Nadu and franchise opportunities.",
  openGraph: {
    title: "Suxus Menswear",
    description:
      "High-quality, affordable menswear collections and franchise opportunities.",
    type: "website",
    url: "https://suxus.co.in",
    siteName: "SUXUS MENS WEAR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suxus Menswear",
    description: "High-quality, affordable menswear collections.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(outfit.variable, "min-h-screen bg-background font-sans antialiased text-foreground")}>
        {children}
      </body>
    </html>
  );
}
