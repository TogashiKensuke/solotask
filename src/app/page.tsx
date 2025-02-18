'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { TaskCard } from '@/components/TaskCard'
import { CompletionMessage } from '@/components/CompletionMessage'
import { getUserIdentifiers } from '@/lib/user'
import { getSupabaseClient } from '@/lib/supabase'

interface Task {
  id: string
  title: string
  description: string | null
  is_completed: boolean
  display_order: number
}

export default function Home() {
  const [currentTask, setCurrentTask] = useState<Task | null>(null)

  useEffect(() => {
    loadNextTask()
  }, [])

  const loadNextTask = async () => {
    const client = await getSupabaseClient()
    const { data, error } = await client
      .from('tasks')
      .select('*')
      .eq('is_completed', false)
      .order('display_order', { ascending: true })
      .limit(1)
      .single()

    if (error) {
      console.error('Error loading task:', error)
      return
    }

    setCurrentTask(data)
  }

  const completeTask = async () => {
    if (!currentTask) return

    try {
      const client = await getSupabaseClient()
      const { error } = await client
        .from('tasks')
        .update({ 
          is_completed: true,
          completed_at: new Date().toISOString() 
        })
        .eq('id', currentTask.id)

      if (error) throw error

      // 残りのタスクを確認
      const { data: remainingTasks, error: fetchError } = await client
        .from('tasks')
        .select('*')
        .eq('is_completed', false)
        .order('display_order', { ascending: true })
        .limit(1)
        .single()

      if (fetchError && fetchError.code === 'PGRST116') {
        // PGRST116はデータが見つからない場合のエラーコード
        setCurrentTask(null)
      } else if (fetchError) {
        console.error('Error fetching next task:', fetchError)
      } else {
        setCurrentTask(remainingTasks)
      }
    } catch (error) {
      console.error('Error completing task:', error)
    }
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
          onComplete={completeTask}
        />
      </div>
    </div>
  )
}
