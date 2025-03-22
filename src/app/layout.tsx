'use client'
import { Inter } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";
import { FeedbackButton } from "@/components/FeedbackButton";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useTranslation } from "@/hooks/useTranslation";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Google Analytics */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
            `,
          }}
        />
        {/* Google AdSense */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${inter.className} antialiased bg-gray-900 text-gray-100`}>
        <LanguageProvider>
          <LayoutContent>{children}</LayoutContent>
        </LanguageProvider>
      </body>
    </html>
  );
}

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  const pathname = usePathname();
  const isTasksPage = pathname === '/tasks';

  return (
    <>
      <nav className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex justify-between h-16 items-center">
            <Link 
              href="/" 
              className="text-xl font-bold text-gray-100 hover:text-gray-300"
            >
              SoloTask
            </Link>
            <div className="flex items-center space-x-4">
              <Link
                href={isTasksPage ? "/" : "/tasks"}
                className="text-gray-300 hover:text-gray-100 px-3 py-2 rounded-md hover:bg-gray-700"
              >
                {isTasksPage ? t('common.task') : t('common.edit')}
              </Link>
              <Link
                href="/about"
                className="text-gray-300 hover:text-gray-100 px-3 py-2 rounded-md hover:bg-gray-700"
              >
                {t('common.about')}
              </Link>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </nav>
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      <CookieConsent />
      {/* <FeedbackButton /> */}
    </>
  );
}
