import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Market Oracle",
  description:
    "A portfolio-centric market intelligence prototype for Indian public market investors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
