import type { Metadata } from "next";
import { Inter, Barlow } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Analytical Data Solutions | Empowering the Leaders of Tomorrow",
  description:
    "Empowering the leaders of tomorrow through IT consulting, cloud infrastructure, data engineering, DevOps, and technical staffing.",
  icons: {
    icon: [
      { url: "/favicon-16.png?v=classic-1", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png?v=classic-1", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png?v=classic-1", sizes: "192x192", type: "image/png" },
      { url: "/favicon-512.png?v=classic-1", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/favicon-180.png?v=classic-1", sizes: "180x180", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${barlow.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
