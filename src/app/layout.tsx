import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ankush Patil | Creative Developer",
  description: "Senior Creative Developer specializing in Next.js, Framer Motion, and high-performance scroll interactions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${interSans.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
