/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Content Security Policyの設定
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://pagead2.googlesyndication.com https://partner.googleadservices.com https://tpc.googlesyndication.com https://www.google-analytics.com https://www.googletagservices.com;"
          }
        ]
      }
    ]
  }
}

module.exports = nextConfig 