import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartShop AI — Commerce Intelligence",
  description: "Run your entire online business smarter.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
