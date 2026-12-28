import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DocMaker | Online PAN Card & Documentation Service Centre",
  description:
    "Apply online for New PAN Card, PAN Correction, Reprint, and Documentation Services with DocMaker Mumbai. Submit details directly on WhatsApp and get complete documentation support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen flex flex-col bg-[#fdfaf0] text-[#2b1d04]">
        {children}
      </body>
    </html>
  );
}
