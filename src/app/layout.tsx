import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SaiSri - Metal Scrap in Hyderabad | Get Latest Price from Suppliers",
  description:
    "Business listings of Metal Scrap, Scrap Metal manufacturers, suppliers and exporters in Hyderabad, Telangana along with their contact details & address.",
  keywords: [
    "Metal Scrap",
    "Scrap Metal",
    "SaiSri",
    "Hyderabad",
    "Telangana",
    "Iron Scrap",
    "Steel Scrap",
    "Copper Scrap",
  ],
  icons: {
    icon: "/saisri-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased bg-background text-foreground font-sans`}>
        {children}
      </body>
    </html>
  );
}
