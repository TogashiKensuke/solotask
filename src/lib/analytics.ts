// セッションIDの取得
const getSessionId = () => {
  let sessionId = sessionStorage.getItem('session_id')
  if (!sessionId) {
    sessionId = crypto.randomUUID()
    sessionStorage.setItem('session_id', sessionId)
  }
  return sessionId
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

// 分析データのキュー
let analyticsQueue: any[] = []

const queueAnalyticsData = (data: any) => {
  analyticsQueue.push(data)
  if (analyticsQueue.length >= 10) {
    sendAnalyticsData()
  }
}

// 分析データの送信
const sendAnalyticsData = async () => {
  if (analyticsQueue.length === 0) return

  try {
    await fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(analyticsQueue),
    })
    analyticsQueue = []
  } catch (error) {
    console.error('Error sending analytics data:', error)
  }
}

// イベントトラッキング
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  // Google Analytics
  if (typeof window.gtag !== 'undefined') {
    window.gtag('event', eventName, properties)
  }

  // 独自の分析データ収集
  const analyticsData = {
    event: eventName,
    properties,
    timestamp: new Date().toISOString(),
    sessionId: getSessionId(),
    taskCompletionRate: calculateTaskCompletionRate(),
    averageFocusTime: calculateAverageFocusTime(),
  }

  queueAnalyticsData(analyticsData)
}

// 定期的なデータ送信
setInterval(sendAnalyticsData, 60000) // 1分ごとに送信 