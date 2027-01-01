import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inquest",
  description: "Autonomous adversarial fact-checking of news reports",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
