import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geist = localFont({ src: "./fonts/GeistVF.woff", variable: "--font-sans", weight: "100 900" });

export const metadata: Metadata = {
  title: "Analytical Data Solutions",
  description: "Texas IT consulting and technical staffing for data, cloud and application teams.",
  icons: {
    icon: [
      { url: "/favicon-16.png?v=ads-cube-1", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png?v=ads-cube-1", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png?v=ads-cube-1", sizes: "192x192", type: "image/png" },
      { url: "/favicon-512.png?v=ads-cube-1", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/favicon-180.png?v=ads-cube-1", sizes: "180x180", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} font-sans antialiased`}>
        <script defer src="/menu.js" />
        {children}
      </body>
    </html>
  );
}
