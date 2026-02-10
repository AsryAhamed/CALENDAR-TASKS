import { Filter } from 'lucide-react'

const TaskFilter = ({ filter, onFilterChange }) => {
  const filters = [
    { value: 'all', label: 'All Tasks' },
    { value: 'pending', label: 'Pending' },
    { value: 'completed', label: 'Completed' }
  ]

  return (
    <div className="mb-4">
      <div className="flex items-center gap-2 mb-3">
        <Filter className="w-4 h-4 text-gray-600" />
        <span className="text-sm font-semibold text-gray-700">Filter</span>
      </div>
      <div className="flex gap-2">
        {filters.map(f => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`
              px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200
              ${filter === f.value 
                ? 'bg-primary-500 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }
            `}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TaskFilter