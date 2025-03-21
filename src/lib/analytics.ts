// gtagの型定義
declare global {
  interface Window {
    gtag: (command: string, eventName: string, params?: any) => void;
  }
}

// セッションIDの取得
const getSessionId = () => {
  try {
    let sessionId = sessionStorage.getItem('session_id')
    if (!sessionId) {
      sessionId = crypto.randomUUID()
      sessionStorage.setItem('session_id', sessionId)
    }
    return sessionId
  } catch (error) {
    console.error('Error managing session:', error)
    return crypto.randomUUID() // フォールバック
  }
}

// データのサニタイズ
function sanitizeData(data: any): any {
  if (typeof data === 'object' && data !== null) {
    const sanitized: any = Array.isArray(data) ? [] : {}
    for (const key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        sanitized[key] = sanitizeData(data[key])
      }
    }
    return sanitized
  }
  if (typeof data === 'string') {
    // 機密情報のパターンを削除
    return data.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
              .replace(/\b\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}\b/g, '[CARD]')
              .replace(/\b\d{3}[-\s]?\d{3}[-\s]?\d{4}\b/g, '[PHONE]')
  }
  return data
}

// レート制限の実装
const rateLimiter = {
  lastSent: 0,
  minInterval: 1000, // 最小送信間隔（ミリ秒）
  canSend(): boolean {
    const now = Date.now()
    if (now - this.lastSent >= this.minInterval) {
      this.lastSent = now
      return true
    }
    return false
  }
}

// 分析データのキュー
let analyticsQueue: any[] = []
const MAX_QUEUE_SIZE = 100 // キューの最大サイズ

const queueAnalyticsData = (data: any) => {
  if (analyticsQueue.length >= MAX_QUEUE_SIZE) {
    analyticsQueue.shift() // 古いデータを削除
  }
  analyticsQueue.push(sanitizeData(data))
  if (analyticsQueue.length >= 10) {
    sendAnalyticsData()
  }
}

// 分析データの送信
const sendAnalyticsData = async () => {
  if (analyticsQueue.length === 0 || !rateLimiter.canSend()) return

  const dataToSend = [...analyticsQueue]
  analyticsQueue = []

  try {
    const response = await fetch('/api/analytics', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'X-CSRF-Token': document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content || ''
      },
      body: JSON.stringify(dataToSend),
    })

    if (!response.ok) {
      throw new Error('Analytics data sending failed')
    }
  } catch (error) {
    console.error('Error sending analytics data:', error)
    // 失敗したデータを再キューイング（ただし上限を超えない）
    const spaceAvailable = MAX_QUEUE_SIZE - analyticsQueue.length
    if (spaceAvailable > 0) {
      analyticsQueue.push(...dataToSend.slice(-spaceAvailable))
    }
  }
}

// イベントトラッキング
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  if (typeof eventName !== 'string' || eventName.length === 0) {
    console.error('Invalid event name')
    return
  }

  // Google Analytics
  if (typeof window.gtag !== 'undefined') {
    window.gtag('event', eventName, sanitizeData(properties))
  }

  // 独自の分析データ収集
  const analyticsData = {
    event: eventName,
    properties: properties,
    timestamp: new Date().toISOString(),
    sessionId: getSessionId(),
    taskCompletionRate: calculateTaskCompletionRate(),
    averageFocusTime: calculateAverageFocusTime(),
  }

  queueAnalyticsData(analyticsData)
}

// 定期的なデータ送信（メモリリーク防止のためcleanup関数を返す）
let sendInterval: number | null = null

export function initAnalytics() {
  if (sendInterval === null) {
    sendInterval = window.setInterval(sendAnalyticsData, 60000) // 1分ごとに送信
  }
}

export function cleanupAnalytics() {
  if (sendInterval !== null) {
    window.clearInterval(sendInterval)
    sendInterval = null
  }
  // 残っているデータを送信
  if (analyticsQueue.length > 0) {
    sendAnalyticsData()
  }
}

// タスク完了率の計算
const calculateTaskCompletionRate = () => {
  const tasks = JSON.parse(localStorage.getItem('solo_tasks') || '[]')
  const completedTasks = tasks.filter((task: any) => task.isCompleted).length
  return tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0
}

// 平均集中時間の計算
const calculateAverageFocusTime = () => {
  const focusTimes = JSON.parse(localStorage.getItem('focus_times') || '[]')
  if (focusTimes.length === 0) return 0
  return focusTimes.reduce((a: number, b: number) => a + b, 0) / focusTimes.length
} 