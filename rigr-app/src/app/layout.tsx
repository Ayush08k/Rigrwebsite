import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RIGR | India's Premier Equipment & Machinery Network",
  description: "Enterprise heavy equipment, verified commercial listings, free technician support, qualified operators, and owner community across India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0c0d0f] text-[#f3f4f6] selection:bg-[#c5a880]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
