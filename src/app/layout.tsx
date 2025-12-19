import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wanderbnb - Find Your Perfect Vacation Rental",
  description: "Discover unique vacation rentals, beach houses, cabins, and more. Book your dream getaway today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
