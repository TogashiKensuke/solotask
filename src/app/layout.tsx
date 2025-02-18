import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SoloTask",
  description: "Focus on one task at a time",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased bg-gray-900 text-gray-100`}>
        <nav className="bg-gray-800 border-b border-gray-700">
          <div className="max-w-5xl mx-auto px-4">
            <div className="flex justify-between h-16 items-center">
              <Link 
                href="/" 
                className="text-xl font-bold text-gray-100 hover:text-gray-300"
              >
                SoloTask
              </Link>
              <div className="flex space-x-4">
                <Link
                  href="/tasks"
                  className="text-gray-300 hover:text-gray-100 px-3 py-2 rounded-md hover:bg-gray-700"
                >
                  Edit
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
