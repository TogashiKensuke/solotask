'use client'
import { useRef, useEffect, useState } from 'react'

interface AdPlacementProps {
  position: 'task-complete' | 'sidebar'
}

export function AdPlacement({ position }: AdPlacementProps) {
  const adRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // 広告の遅延読み込み
          const script = document.createElement('script')
          script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'
          script.async = true
          document.head.appendChild(script)
        }
      },
      { threshold: 0.5 }
    )

    if (adRef.current) {
      observer.observe(adRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div 
      ref={adRef}
      className={`ad-container ${position} ${isVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
    >
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot="XXXXXXXXXX"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      <p className="text-xs text-gray-400 text-center mt-2">
        広告表示
      </p>
    </div>
  )
} 