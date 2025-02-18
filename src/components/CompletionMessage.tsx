import Link from 'next/link'

export function CompletionMessage() {
  return (
    <div className="text-center p-8">
      <h2 className="text-2xl font-bold text-gray-100 mb-4">
        🎉 All tasks completed!
      </h2>
      <Link 
        href="/tasks" 
        className="text-blue-400 hover:text-blue-300 underline"
      >
        Add a new task
      </Link>
    </div>
  )
} 