'use client'
import { useTranslation } from '@/hooks/useTranslation'

export default function PrivacyPage() {
  const { t } = useTranslation()

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">{t('privacy.title')}</h1>
      <p className="text-gray-600 mb-8">{t('privacy.lastUpdated')}</p>

      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold mb-4">{t('privacy.sections.dataCollection')}</h2>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">{t('privacy.sections.dataUse')}</h2>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">{t('privacy.sections.dataProtection')}</h2>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">{t('privacy.sections.cookies')}</h2>
        </section>
      </div>
    </div>
  )
} 