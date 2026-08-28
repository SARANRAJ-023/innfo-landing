import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";

// Import Raleway font
const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"], // optional: include weights you need
});

export const metadata: Metadata = {
  title: "Innfo - PG Management",
  description: "Innfo - PG Management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${raleway.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
