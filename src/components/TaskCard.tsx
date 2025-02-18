interface TaskCardProps {
  title: string
  description?: string | null
  onComplete: () => void
}

export function TaskCard({ title, description, onComplete }: TaskCardProps) {
  return (
    <div className="bg-gray-800 shadow-lg rounded-lg p-6 border border-gray-700">
      <h1 className="text-2xl font-bold text-gray-100 mb-4">{title}</h1>
      {description && (
        <p className="text-gray-300 mb-6">{description}</p>
      )}
      <div className="flex justify-end">
        <button
          onClick={onComplete}
          className="bg-blue-600 text-gray-100 px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Complete
        </button>
      </div>
    </div>
  )
} 