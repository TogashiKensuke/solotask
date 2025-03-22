import { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    default: "SoloTask - シングルタスク特化型タスク管理ツール | 集中力向上アプリ",
    template: "%s | SoloTask - 生産性向上ツール"
  },
  description: "SoloTaskは、1つのタスクに集中することで生産性を向上させる新しいタスク管理ツール。マルチタスクによる生産性低下を防ぎ、マインドフルな作業環境を実現します。シンプルで直感的なUIで、デジタルミニマリズムを実践できます。",
  keywords: [
    // 英語キーワード
    "single-tasking tool",
    "focus management",
    "deep work",
    "mindful productivity",
    "task management",
    "digital minimalism",
    "one task at a time",
    "productivity improvement",
    "concentration enhancement",
    "task focus app",
    // 日本語キーワード
    "シングルタスク",
    "タスク管理ツール",
    "集中力向上",
    "生産性向上",
    "デジタルミニマリズム",
    "マインドフル作業",
    "タスク集中",
    "マルチタスク対策",
    "シンプルタスク管理",
    "ミニマリスト生産性"
  ],
  openGraph: {
    title: "SoloTask - シングルタスク特化型タスク管理ツール",
    description: "1つのタスクに集中することで生産性を向上。マインドフルな作業環境で効率的なタスク管理を実現。",
    locale: "ja_JP",
    alternateLocale: "en_US",
    type: "website",
    siteName: "SoloTask",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SoloTask - シングルタスク特化型タスク管理ツール"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "SoloTask - シングルタスク特化型タスク管理",
    description: "1つのタスクに集中して生産性を向上させるタスク管理ツール",
    images: ["/twitter-image.png"]
  },
  alternates: {
    languages: {
      'en-US': '/en',
      'ja-JP': '/ja'
    }
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  }
} 