'use client'
import { useState, useEffect } from 'react'
import { useTranslation } from '@/hooks/useTranslation'

export function CookieConsent() {
  const [accepted, setAccepted] = useState(false)
  const { t } = useTranslation()

  useEffect(() => {
    const hasAccepted = localStorage.getItem('cookie-consent')
    if (hasAccepted) setAccepted(true)
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'true')
    setAccepted(true)
  }

  if (accepted) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 p-4 z-50">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <p className="text-gray-300 text-sm">
          {t('cookie.message')}{' '}
          <a href="/privacy" className="text-blue-400 hover:underline ml-2">
            {t('cookie.privacyLink')}
          </a>
        </p>
        <button
          onClick={handleAccept}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
        >
          {t('common.accept')}
        </button>
      </div>
    </div>
  )
} 