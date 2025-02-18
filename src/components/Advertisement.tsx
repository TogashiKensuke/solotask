'use client'
import { useEffect, useRef } from 'react'

// グローバルな型定義を追加
declare global {
  interface Window {
    adsbygoogle: any[]
  }
}

export function Advertisement() {
  const adRef = useRef<HTMLDivElement>(null)
  const isLoaded = useRef(false)

  useEffect(() => {
    if (isLoaded.current || !adRef.current) return
    
    try {
      // AdSenseの非同期読み込み
      const script = document.createElement('script')
      script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'
      script.async = true
      script.crossOrigin = 'anonymous'
      script.dataset.adClient = 'ca-pub-XXXXXXXXXXXXXXXX' // あなたのAdSenseコード
      document.head.appendChild(script)

      // 広告の表示
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      isLoaded.current = true
    } catch (error) {
      console.error('Error loading ads:', error)
    }
  }, [])

  return (
    <div ref={adRef} className="my-8 text-center">
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" // あなたのAdSenseコード
        data-ad-slot="XXXXXXXXXX" // 広告ユニットのID
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
} 