import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Uthman | AI Product Engineer & Web Developer",
  description:
    "Portfolio of Uthman — AI Product Engineer and Web Developer building intelligent digital products and modern web experiences.",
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