import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  metadataBase: new URL("https://vegh.life"),
  title: "VEGH — Be Vague",
  description:
    "The world is your unfinished map. VEGH is bringing real-world movement and competition beyond the screen. Velocity Over Virtual. Coming soon.",
  keywords: [
    "VEGH",
    "Be Vague",
    "Velocity Over Virtual",
    "Vega",
    "fitness gaming",
    "street athletics",
    "competitive movement",
    "real world gaming",
  ],
  authors: [{ name: "VEGH Movement" }],
  openGraph: {
    title: "VEGH — Be Vague",
    description:
      "The world is your unfinished map. Real-world competitive movement beyond the screen.",
    url: "https://vegh.life",
    siteName: "VEGH",
    images: [
      {
        url: "/app_logo_512.png",
        width: 512,
        height: 512,
        alt: "VEGH Heraldic Insignia",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VEGH — Be Vague",
    description: "The world is your unfinished map. Velocity Over Virtual.",
    images: ["/app_logo_512.png"],
  },
  icons: {
    icon: "/app_logo.svg",
    apple: "/app_logo_512.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark selection:bg-white selection:text-black">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-black text-white antialiased overflow-x-hidden font-sans">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
