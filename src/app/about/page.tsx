'use client'
import { useTranslation } from '@/hooks/useTranslation'

export default function AboutPage() {
  const { t } = useTranslation()

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">{t('about.title')}</h1>

      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">{t('about.whatIs.title')}</h2>
          <p className="text-gray-300 mb-4">{t('about.whatIs.description')}</p>
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>{t('about.whatIs.point1')}</li>
              <li>{t('about.whatIs.point2')}</li>
              <li>{t('about.whatIs.point3')}</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">{t('about.howTo.title')}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-medium mb-3">{t('about.howTo.step1.title')}</h3>
              <p className="text-gray-300">{t('about.howTo.step1.description')}</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-medium mb-3">{t('about.howTo.step2.title')}</h3>
              <p className="text-gray-300">{t('about.howTo.step2.description')}</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-medium mb-3">{t('about.howTo.step3.title')}</h3>
              <p className="text-gray-300">{t('about.howTo.step3.description')}</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-medium mb-3">{t('about.howTo.step4.title')}</h3>
              <p className="text-gray-300">{t('about.howTo.step4.description')}</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">{t('about.benefits.title')}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-medium mb-3">{t('about.benefits.focus.title')}</h3>
              <p className="text-gray-300">{t('about.benefits.focus.description')}</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-medium mb-3">{t('about.benefits.productivity.title')}</h3>
              <p className="text-gray-300">{t('about.benefits.productivity.description')}</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-medium mb-3">{t('about.benefits.stress.title')}</h3>
              <p className="text-gray-300">{t('about.benefits.stress.description')}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
} 