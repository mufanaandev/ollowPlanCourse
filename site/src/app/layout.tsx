import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import "@/components/parts/parts.css";

const jost = Jost({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ollow Plan · Build it yourself",
  description: "Build a construction planning app on your own computer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jost.className}>
      <body>{children}</body>
    </html>
  );
}
