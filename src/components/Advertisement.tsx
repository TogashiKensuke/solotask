'use client'
import { useEffect } from 'react'

declare global {
  interface Window {
    adsbygoogle: any[]
  }
}

export function Advertisement() {
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.adsbygoogle) {
        console.log('AdSense script loaded, pushing ad')
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      } else {
        console.log('AdSense script not ready yet')
        const timer = setTimeout(() => {
          if (window.adsbygoogle) {
            ;(window.adsbygoogle = window.adsbygoogle || []).push({})
          }
        }, 1000)
        return () => clearTimeout(timer)
      }
    } catch (err) {
      console.error('Error loading ad:', err)
    }
  }, [])

  const adProps = {
    className: 'adsbygoogle',
    style: { display: 'block' },
    'data-ad-client': 'ca-pub-3511287061760981',
    'data-ad-slot': '2631570529',
    'data-ad-format': 'auto',
    'data-full-width-responsive': 'true'
  } as any

  return (
    <div className="my-8 text-center">
      <ins {...adProps} />
    </div>
  )
}