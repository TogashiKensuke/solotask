'use client'
import { useLanguage } from '@/contexts/LanguageContext'

const flags = {
  en: '🇺🇸',
  ja: '🇯🇵'
}

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ja' : 'en')
  }

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-gray-100 px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
      aria-label={`Switch to ${language === 'en' ? 'Japanese' : 'English'}`}
    >
      <span className="text-lg" role="img" aria-label={language === 'en' ? 'US flag' : 'Japanese flag'}>
        {flags[language]}
      </span>
    </button>
  )
} 