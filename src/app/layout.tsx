import { Inter } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";
import { FeedbackButton } from "@/components/FeedbackButton";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Navigation } from "@/components/Navigation";
import { GoogleAnalytics } from '@next/third-parties/google'

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3511287061760981"
          crossOrigin="anonymous"
        />
        <meta name="google-adsense-account" content="ca-pub-3511287061760981" />
      </head>
      <body className={`${inter.className} antialiased bg-gray-900 text-gray-100`}>
        <LanguageProvider>
          <Navigation />
          <main className="container mx-auto px-4 py-8">
            {children}
          </main>
          <CookieConsent />
          {/* <FeedbackButton /> */}
        </LanguageProvider>
        <GoogleAnalytics gaId="G-LV9YYNMZKY" />
      </body>
    </html>
  );
}
