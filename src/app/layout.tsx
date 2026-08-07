import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "@/src/styles/globals.css";
import { Providers } from "@/src/components/Providers";
import { MandatoryDisclosure } from "@/src/components/MandatoryDisclosure";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Gem Reserve | Building the Infrastructure for Gemstone Tokenization",
  description: "Gem Reserve is developing infrastructure for gemstone tokenization. Pre-launch institutional platform. No tokens are currently being offered.",
  icons: {
    icon: "/favicon (2).png",
    shortcut: "/favicon (2).png",
    apple: "/favicon (2).png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${inter.className} ${cormorant.variable} ${cormorant.className}`}>
        <Providers>
          <MandatoryDisclosure />
          {children}
        </Providers>
      </body>
    </html>
  );
}
