import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Topbar } from "@/components/Topbar";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Zeynora Reward Unlock",
  description: "Unlock your reward at Zeynora",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <Topbar />
        {children}
      </body>
    </html>
  );
}
