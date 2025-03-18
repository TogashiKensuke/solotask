'use client'
import { useState } from 'react'
import { useTranslation } from '@/hooks/useTranslation'

export function FeedbackButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [feedback, setFeedback] = useState('')
  const { t } = useTranslation()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedback }),
      })
      setFeedback('')
      setIsOpen(false)
      alert('フィードバックありがとうございます！')
    } catch (error) {
      console.error('Error sending feedback:', error)
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
        >
          {t('feedback.title')}
        </button>
      ) : (
        <div className="bg-white p-4 rounded-lg shadow-lg w-80">
          <form onSubmit={handleSubmit}>
            <h3 className="text-lg font-semibold mb-2">{t('feedback.title')}</h3>
            <p className="text-gray-600 mb-4">{t('feedback.message')}</p>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full p-2 border rounded-lg mb-4"
              rows={4}
              placeholder={t('feedback.message')}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                {t('common.cancel')}
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                {t('feedback.submit')}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
} 