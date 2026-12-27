import type { AppProps } from "next/app";
import localFont from "next/font/local";
import "@/app/globals.css";

const geist = localFont({ src: "../app/fonts/GeistVF.woff", variable: "--font-sans", weight: "100 900" });

export default function OverviewApp({ Component, pageProps }: AppProps) {
  return <div className={geist.variable}><Component {...pageProps} /></div>;
}
