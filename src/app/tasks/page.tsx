'use client'
import { useState, useEffect } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import type { DropResult } from '@hello-pangea/dnd'
import Link from 'next/link'
import { useTranslation } from '@/hooks/useTranslation'
import { 
  getTasks, 
  addTask, 
  updateTask, 
  completeTask, 
  updateTasksOrder,
  type Task 
} from '@/lib/storage'
import { Advertisement } from '@/components/Advertisement'

export default function TasksPage() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tasks, setTasks] = useState<Task[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const { t } = useTranslation()

  useEffect(() => {
    loadTasks()
  }, [])

  const loadTasks = () => {
    const loadedTasks = getTasks().filter(task => !task.isCompleted)
    setTasks(loadedTasks)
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

  const handleCompleteTask = (taskId: string) => {
    const updatedTask = completeTask(taskId)
    if (updatedTask) {
      if (editingTask?.id === taskId) {
        cancelEditing()
      }
      loadTasks()
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const allTasks = getTasks()
      const incompleteTasks = allTasks.filter(t => !t.isCompleted)

      if (incompleteTasks.length >= 20) {
        alert('You can only create up to 20 tasks')
        return
      }

      const maxOrder = Math.max(...tasks.map(t => t.displayOrder), -1)
      
      if (editingTask) {
        updateTask(editingTask.id, {
          title,
          description: description || undefined
        })
      } else {
        addTask({
          title,
          description: description || undefined,
          isCompleted: false,
          displayOrder: maxOrder + 1
        })
      }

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

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return

    const items = Array.from(tasks)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    setTasks(items)
    updateTasksOrder(items.map(task => task.id))
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 p-4">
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

      <Advertisement />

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
                            onClick={() => handleCompleteTask(task.id)}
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

      {/* Footer Links */}
      <div className="mt-8 pt-4 border-t border-gray-700">
        <div className="flex justify-center space-x-8 text-sm">
          <Link
            href="/terms"
            className="text-gray-400 hover:text-gray-300 transition-colors"
          >
            {t('common.terms')}
          </Link>
          <Link
            href="/privacy"
            className="text-gray-400 hover:text-gray-300 transition-colors"
          >
            {t('common.privacy')}
          </Link>
        </div>
      </div>
    </div>
  )
} 