import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "La Meyrinoise - Authentic Italian Restaurant in Meyrin",
  description: "Experience authentic Italian cuisine at La Meyrinoise in Meyrin. Serving delicious pizzas, pastas, and traditional Italian dishes in a warm, welcoming atmosphere.",
  keywords: ["La Meyrinoise", "Italian restaurant", "Meyrin", "Geneva", "pizza", "pasta", "Italian cuisine", "restaurant", "dining", "Switzerland"],
  authors: [{ name: "La Meyrinoise" }],
  openGraph: {
    title: "La Meyrinoise - Authentic Italian Restaurant",
    description: "Experience authentic Italian cuisine at La Meyrinoise in Meyrin. Serving delicious pizzas, pastas, and traditional Italian dishes.",
    url: "https://lameyrinoise.ch",
    siteName: "La Meyrinoise",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "La Meyrinoise - Authentic Italian Restaurant",
    description: "Experience authentic Italian cuisine at La Meyrinoise in Meyrin.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
