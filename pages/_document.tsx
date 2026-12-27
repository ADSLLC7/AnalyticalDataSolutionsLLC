import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon-32.png?v=ads-cube-1" />
        <link rel="apple-touch-icon" href="/favicon-180.png?v=ads-cube-1" />
        <script defer src="/menu.js" />
      </Head>
      <body><Main /><NextScript /></body>
    </Html>
  );
}
