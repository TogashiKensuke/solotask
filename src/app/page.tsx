'use client'
import { useEffect, useState } from 'react'
import { TaskCard } from '@/components/TaskCard'
import { CompletionMessage } from '@/components/CompletionMessage'
import { getTasks, completeTask, type Task } from '@/lib/storage'

export default function Home() {
  const [currentTask, setCurrentTask] = useState<Task | null>(null)

  useEffect(() => {
    loadNextTask()
  }, [])

  const loadNextTask = () => {
    const tasks = getTasks()
    const nextTask = tasks
      .filter(task => !task.isCompleted)
      .sort((a, b) => a.displayOrder - b.displayOrder)[0]

    setCurrentTask(nextTask || null)
  }

  const handleCompleteTask = () => {
    if (!currentTask) return

    completeTask(currentTask.id)
    loadNextTask()
  }

  if (!currentTask) {
    return <CompletionMessage />
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <div className="w-full max-w-xl px-4">
        <TaskCard
          title={currentTask.title}
          description={currentTask.description}
          onComplete={handleCompleteTask}
        />
      </div>
    </div>
  )
}
