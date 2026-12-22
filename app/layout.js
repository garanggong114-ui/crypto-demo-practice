import "./globals.css";

export const metadata = {
  title: "Crypto Demo Practice — Fake Money, Real Learning",
  description: "Practice crypto spot trading with $10,000 fake money. No real money can be gained or lost. By Garang Gong Guet Garang.",
  manifest: "/manifest.webmanifest",
};

export const viewport = { themeColor: "#07111f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
