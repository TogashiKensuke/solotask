import { ReactNode } from 'react'

export type Language = 'en' | 'ja'

export const defaultLanguage: Language = 'en'

export const languages: Record<Language, string> = {
  en: 'English',
  ja: '日本語'
}

interface TranslationNode {
  [key: string]: string | TranslationNode
}

export type TranslationValue = string | TranslationNode

export const translations: Record<Language, Record<string, TranslationValue>> = {
  en: {
    common: {
      accept: 'Accept',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close',
      terms: 'Terms',
      privacy: 'Privacy',
      about: 'About',
      task: 'Task'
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
    },
    about: {
      title: 'About SoloTask',
      whatIs: {
        title: 'What is SoloTask?',
        description: 'SoloTask is a unique task management tool designed to help you focus on one task at a time, increasing productivity and reducing stress from multitasking. ※All processing is done in the browser, so your task data is never sent to any server.',
        point1: 'Single-task focus to maximize concentration',
        point2: 'Simple and intuitive interface',
        point3: 'Science-based approach to productivity'
      },
      howTo: {
        title: 'How to Use',
        step1: {
          title: '1. Add Your Tasks',
          description: 'Create a list of tasks you need to complete. Add descriptions if needed.'
        },
        step2: {
          title: '2. Prioritize',
          description: 'Arrange your tasks in order of priority by dragging and dropping.'
        },
        step3: {
          title: '3. Focus on One',
          description: 'Work on one task at a time. The app shows only your current task to maintain focus.'
        },
        step4: {
          title: '4. Complete and Progress',
          description: 'Mark tasks as complete and move on to the next one.'
        }
      },
      benefits: {
        title: 'Benefits',
        focus: {
          title: 'Enhanced Focus',
          description: 'Eliminate distractions by focusing on one task at a time.'
        },
        productivity: {
          title: 'Increased Productivity',
          description: 'Complete tasks more efficiently without context switching.'
        },
        stress: {
          title: 'Reduced Stress',
          description: 'Less overwhelm from trying to juggle multiple tasks.'
        }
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
      close: '閉じる',
      terms: '利用規約',
      privacy: 'プライバシー',
      about: '説明',
      task: 'タスク'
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
    },
    about: {
      title: 'SoloTaskについて',
      whatIs: {
        title: 'SoloTaskとは？',
        description: 'SoloTaskは、1つのタスクに集中することで生産性を向上させ、マルチタスクによるストレスを軽減する新しいタスク管理ツールです。※処理は全てブラウザ上で行なっているため、タスクデータが送られることはありません。',
        point1: '集中力を最大化する単一タスク集中方式',
        point2: 'シンプルで直感的なインターフェース',
        point3: '科学的アプローチに基づく生産性向上'
      },
      howTo: {
        title: '使い方',
        step1: {
          title: '1. タスクを追加',
          description: '完了が必要なタスクをリストに追加します。必要に応じて説明を加えることもできます。'
        },
        step2: {
          title: '2. 優先順位付け',
          description: 'ドラッグ＆ドロップで優先順位に応じてタスクを並び替えます。'
        },
        step3: {
          title: '3. 1つに集中',
          description: '一度に1つのタスクに取り組みます。アプリは集中を維持するため、現在のタスクのみを表示します。'
        },
        step4: {
          title: '4. 完了して次へ',
          description: 'タスクを完了としてマークし、次のタスクに進みます。'
        }
      },
      benefits: {
        title: 'メリット',
        focus: {
          title: '集中力の向上',
          description: '1つのタスクに集中することで、気が散る要因を排除します。'
        },
        productivity: {
          title: '生産性の向上',
          description: 'コンテキストスイッチングを減らし、効率的にタスクを完了します。'
        },
        stress: {
          title: 'ストレス軽減',
          description: '複数のタスクを同時にこなす負担から解放されます。'
        }
      }
    }
  }
}

export function getTranslation(lang: Language, key: string): string {
  const keys = key.split('.')
  let value: any = translations[lang]

  for (const k of keys) {
    if (value && typeof value === 'object') {
      value = value[k]
    } else {
      return key
    }
  }

  return typeof value === 'string' ? value : key
} 