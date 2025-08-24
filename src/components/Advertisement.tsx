'use client'
import { useEffect } from 'react'

// グローバルな型定義を追加
declare global {
  interface Window {
    adsbygoogle: any[]
  }
}

export function Advertisement() {
  useEffect(() => {
    console.log('Advertisement component mounted')
    console.log('adsbygoogle available:', typeof window.adsbygoogle !== 'undefined')
    
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({})
      console.log('Ad push successful')
    } catch (err) {
      console.error('Error loading ad:', err)
    }
  }, [])

  return (
    <div className="my-8">
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-3511287061760981"
        data-ad-slot="1515227142"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
}