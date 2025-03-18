'use client'
import { useTranslation } from '@/hooks/useTranslation'

export default function TermsPage() {
  const { t } = useTranslation()

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">{t('terms.title')}</h1>
      <p className="text-gray-600 mb-8">{t('terms.lastUpdated')}</p>

      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold mb-4">{t('terms.sections.introduction')}</h2>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">{t('terms.sections.usage')}</h2>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">{t('terms.sections.privacy')}</h2>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">{t('terms.sections.changes')}</h2>
        </section>
      </div>
    </div>
  )
} 