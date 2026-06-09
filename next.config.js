/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Google Analytics のための設定
  experimental: {
    optimizePackageImports: ['@next/third-parties']
  },
  // セキュリティヘッダ — 姉妹サイト ikezu.gatowostudio.com と同方針。
  // CSP はあえて適用しない:
  //  - AdSense は 'unsafe-inline'/'unsafe-eval' を要求するため CSP の XSS 防御価値がほぼ無くなる。
  //  - Google は AdSense の配信ドメインを随時変更し完全な allowlist を公表しないため、
  //    enforce すると将来広告が無言で停止する（過去サブドメインで手動広告が出なかった原因がこれ）。
  //  → 副作用が無く効果の明確なヘッダのみ適用する。
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // クリックジャッキング対策（自ページの被フレーム禁止。広告は子フレームなので無影響）
          { key: 'X-Frame-Options', value: 'DENY' },
          // MIME スニッフィング無効化
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // 未使用の強力 API を無効化（広告の topics/attribution には不干渉）
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // HSTS は段階導入。まず 1 日で様子見し、安定後に 31536000（1年）へ。
          // includeSubDomains/preload は付けない（本家ルートや他サブドメインを巻き込まないため）。
          { key: 'Strict-Transport-Security', value: 'max-age=86400' },
        ]
      }
    ]
  }
}

module.exports = nextConfig
