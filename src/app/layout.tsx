import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chinese flash cards",
  description: "A simple app to help you learn Chinese characters",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
