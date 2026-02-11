import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MuteTaxes - Singapore Business Services",
  description:
    "From company incorporation to accounting, banking, and compliance, we handle everything so you can focus on building your dream business.",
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
