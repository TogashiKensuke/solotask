import { ReactNode } from 'react'

export type Language = 'en' | 'ja'

export const defaultLanguage: Language = 'en'

export const languages: Record<Language, string> = {
  en: 'English',
  ja: '日本語'
}

export type TranslationValue = string | ReactNode | Record<string, TranslationValue>

export const translations: Record<Language, Record<string, TranslationValue>> = {
  en: {
    common: {
      accept: 'Accept',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close'
    },
    cookie: {
      message: 'This site uses cookies to provide better service.',
      privacyLink: 'Privacy Policy'
    },
    feedback: {
      title: 'Feedback',
      message: 'Your feedback helps us improve our service.',
      submit: 'Submit Feedback'
    },
    terms: {
      title: 'Terms of Service',
      lastUpdated: 'Last updated: March 20, 2024',
      sections: {
        introduction: 'Welcome to our service. By using our service, you agree to these terms.',
        usage: 'You may use our service for personal or commercial purposes.',
        privacy: 'We respect your privacy and protect your data.',
        changes: 'We may update these terms from time to time.'
      }
    },
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: March 20, 2024',
      sections: {
        dataCollection: 'We collect minimal data necessary for service operation.',
        dataUse: 'Your data is used to improve our service.',
        dataProtection: 'We implement security measures to protect your data.',
        cookies: 'We use cookies to enhance your experience.'
      }
    }
  },
  ja: {
    common: {
      accept: '同意する',
      cancel: 'キャンセル',
      save: '保存',
      delete: '削除',
      edit: '編集',
      close: '閉じる'
    },
    cookie: {
      message: '当サイトでは、より良いサービスを提供するためにクッキーを使用しています。',
      privacyLink: 'プライバシーポリシー'
    },
    feedback: {
      title: 'フィードバック',
      message: 'フィードバックはサービスの改善に役立ちます。',
      submit: 'フィードバックを送信'
    },
    terms: {
      title: '利用規約',
      lastUpdated: '最終更新日: 2024年3月20日',
      sections: {
        introduction: '当サービスをご利用いただき、ありがとうございます。本サービスをご利用いただくことで、これらの利用規約に同意したものとみなされます。',
        usage: '本サービスは個人または商用目的でご利用いただけます。',
        privacy: '私たちはあなたのプライバシーを尊重し、データを保護します。',
        changes: 'これらの利用規約は随時更新される場合があります。'
      }
    },
    privacy: {
      title: 'プライバシーポリシー',
      lastUpdated: '最終更新日: 2024年3月20日',
      sections: {
        dataCollection: 'サービス運営に必要な最小限のデータのみを収集します。',
        dataUse: '収集したデータはサービスの改善に使用されます。',
        dataProtection: 'データ保護のためのセキュリティ対策を実施しています。',
        cookies: 'より良い体験を提供するためにクッキーを使用しています。'
      }
    }
  }
}

export function getTranslation(lang: Language, key: string): TranslationValue {
  const keys = key.split('.')
  let value: TranslationValue = translations[lang]

  for (const k of keys) {
    if (typeof value === 'object' && value !== null) {
      value = (value as Record<string, TranslationValue>)[k]
    } else {
      return key
    }
  }

  return value || key
} 