import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "42WR Color Engine",
  description: "Generate elite color palettes for professional brand work",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
