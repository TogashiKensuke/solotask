'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import type { DropResult } from '@hello-pangea/dnd'
import { getUserIdentifiers } from '@/lib/user'
import { Advertisement } from '@/components/Advertisement'
import { getSupabaseClient } from '@/lib/supabase'

interface Task {
  id: string
  title: string
  description: string | null
  is_completed: boolean
  display_order: number
}

export default function TasksPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tasks, setTasks] = useState<Task[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  useEffect(() => {
    loadTasks()
  }, [])

  const loadTasks = async () => {
    const client = await getSupabaseClient()
    const { data, error } = await client
      .from('tasks')
      .select('*')
      .eq('is_completed', false)
      .order('display_order', { ascending: true })

    if (error) {
      console.error('Error loading tasks:', error)
      return
    }

    setTasks(data || [])
  }

  const startEditing = (task: Task) => {
    setEditingTask(task)
    setTitle(task.title)
    setDescription(task.description || '')
  }

  const cancelEditing = () => {
    setEditingTask(null)
    setTitle('')
    setDescription('')
  }

  const completeTask = async (taskId: string) => {
    try {
      const client = await getSupabaseClient()
      const { error } = await client
        .from('tasks')
        .update({ 
          is_completed: true,
          completed_at: new Date().toISOString()
        })
        .eq('id', taskId)

      if (error) throw error

      // 編集中のタスクをクリア
      if (editingTask?.id === taskId) {
        setEditingTask(null)
        setTitle('')
        setDescription('')
      }

      // 残りのタスクを取得
      const { data: remainingTasks, error: fetchError } = await client
        .from('tasks')
        .select('*')
        .eq('is_completed', false)
        .order('display_order', { ascending: true })

      if (fetchError) {
        console.error('Error fetching remaining tasks:', fetchError)
        return
      }

      // タスク一覧を更新
      setTasks(remainingTasks || [])

    } catch (error) {
      console.error('Error completing task:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const client = await getSupabaseClient()
      const identifiers = await getUserIdentifiers()
      
      // 現在のタスク数をチェック
      const { count, error: countError } = await client
        .from('tasks')
        .select('*', { count: 'exact', head: true })
        .eq('is_completed', false)
        .match({
          ...(identifiers.userId ? { user_id: identifiers.userId } : { anonymous_id: identifiers.anonymousId })
        })

      if (countError) throw countError

      if (count && count >= 20) {
        alert('You can only create up to 20 tasks')
        return
      }

      // 最大の display_order を取得
      const { data: maxOrderTask } = await client
        .from('tasks')
        .select('display_order')
        .order('display_order', { ascending: false })
        .limit(1)
        .single()

      const newOrder = (maxOrderTask?.display_order || 0) + 1
      
      const { error } = await client.from('tasks').insert([
        {
          title,
          description,
          is_completed: false,
          user_id: identifiers.userId,
          anonymous_id: identifiers.anonymousId,
          display_order: newOrder
        },
      ])

      if (error) throw error

      setTitle('')
      setDescription('')
      setEditingTask(null)
      loadTasks()
    } catch (error) {
      console.error('Error saving task:', error)
      alert('Failed to save task')
    } finally {
      setIsSubmitting(false)
    }
  }

  const onDragEnd = async (result: DropResult) => {
    if (!result.destination) return

    const items = Array.from(tasks)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    setTasks(items)

    try {
      const client = await getSupabaseClient()
      const updates = items.map((task, index) => ({
        id: task.id,
        display_order: index + 1,
        title: task.title,
        description: task.description,
        is_completed: task.is_completed
      }))

      const { error } = await client
        .from('tasks')
        .upsert(updates, {
          onConflict: 'id'
        })

      if (error) throw error
    } catch (error) {
      console.error('Error updating order:', error)
      loadTasks()
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 p-4">
      {/* Task creation/edit form */}
      <div className="bg-gray-800 shadow-sm border border-gray-700 rounded-lg p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-100 placeholder-gray-400"
              placeholder="New task"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-blue-600 text-gray-100 px-4 py-2 rounded hover:bg-blue-700 transition-colors disabled:bg-gray-700 disabled:text-gray-500 shadow-sm"
              >
                {editingTask ? 'Update' : 'Add'}
              </button>
              {editingTask && (
                <button
                  type="button"
                  onClick={cancelEditing}
                  className="bg-gray-700 text-gray-300 px-4 py-2 rounded hover:bg-gray-600 transition-colors shadow-sm"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-100 placeholder-gray-400"
              placeholder="Description (optional)"
              rows={2}
            />
          </div>
        </form>
      </div>

      {/* <Advertisement /> */}

      {/* Task list */}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="tasks">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="space-y-2"
            >
              {tasks.length === 0 ? (
                <div className="text-center p-6 bg-gray-800 border border-gray-700 rounded-lg">
                  <p className="text-gray-300">🎉 All tasks completed!</p>
                </div>
              ) : (
                tasks.map((task, index) => (
                  <Draggable key={task.id} draggableId={task.id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={`bg-gray-800 border border-gray-700 shadow-sm rounded p-3 flex items-center justify-between hover:bg-gray-750 transition-colors cursor-move ${
                          snapshot.isDragging ? 'shadow-lg ring-2 ring-blue-500' : ''
                        }`}
                      >
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-100">{task.title}</h3>
                          {task.description && (
                            <p className="text-sm text-gray-300 mt-1">{task.description}</p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEditing(task)}
                            className="text-sm bg-gray-700 text-blue-400 px-2 py-1 rounded border border-gray-600 hover:bg-gray-600 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => completeTask(task.id)}
                            className="text-sm bg-gray-700 text-green-400 px-2 py-1 rounded border border-gray-600 hover:bg-gray-600 transition-colors"
                          >
                            Complete
                          </button>
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))
              )}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  )
} 