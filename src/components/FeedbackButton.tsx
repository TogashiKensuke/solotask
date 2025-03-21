'use client'
import { useState } from 'react'
import { useTranslation } from '@/hooks/useTranslation'

// フィードバックの最大長
const MAX_FEEDBACK_LENGTH = 1000;

// フィードバックのバリデーション
function validateFeedback(feedback: string): boolean {
  return (
    typeof feedback === 'string' &&
    feedback.length > 0 &&
    feedback.length <= MAX_FEEDBACK_LENGTH &&
    // 基本的なXSS対策
    !/<script|javascript:|data:|vbscript:|<img|<iframe|<style|<link|<meta/i.test(feedback)
  );
}

// HTMLエスケープ
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function FeedbackButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [error, setError] = useState('')
  const { t } = useTranslation()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!validateFeedback(feedback)) {
      setError('無効なフィードバックです。');
      return;
    }

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'X-CSRF-Token': document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content || ''
        },
        body: JSON.stringify({ 
          feedback: escapeHtml(feedback.trim()),
          timestamp: new Date().toISOString()
        }),
      });

      if (!response.ok) {
        throw new Error('フィードバックの送信に失敗しました');
      }

      setFeedback('')
      setIsOpen(false)
      alert('フィードバックありがとうございます！')
    } catch (error) {
      console.error('Error sending feedback:', error)
      setError('フィードバックの送信に失敗しました。後でもう一度お試しください。')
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
            {error && (
              <p className="text-red-500 text-sm mb-2">{error}</p>
            )}
            <textarea
              value={feedback}
              onChange={(e) => {
                setFeedback(e.target.value)
                if (e.target.value.length > MAX_FEEDBACK_LENGTH) {
                  setError(`フィードバックは${MAX_FEEDBACK_LENGTH}文字以内で入力してください。`)
                } else {
                  setError('')
                }
              }}
              className="w-full p-2 border rounded-lg mb-4"
              rows={4}
              maxLength={MAX_FEEDBACK_LENGTH}
              placeholder={t('feedback.message')}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  setFeedback('')
                  setError('')
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                {t('common.cancel')}
              </button>
              <button
                type="submit"
                disabled={!feedback.trim() || !!error}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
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