import { Check, Edit2, Trash2, Clock, Flag } from 'lucide-react'
import { useTask } from '../context/TaskContext'
import { formatTime } from '../utils/dateUtils'

const TaskCard = ({ task, selectedDate, onEdit }) => {
  const { deleteTask, toggleTaskComplete } = useTask()

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(selectedDate, task.id)
    }
  }

  const getCategoryColor = (category) => {
    const colors = {
      work: 'bg-blue-100 text-blue-700 border-blue-200',
      personal: 'bg-green-100 text-green-700 border-green-200',
      health: 'bg-red-100 text-red-700 border-red-200',
      other: 'bg-gray-100 text-gray-700 border-gray-200'
    }
    return colors[category] || colors.other
  }

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'text-red-500',
      medium: 'text-yellow-500',
      low: 'text-green-500'
    }
    return colors[priority] || colors.medium
  }

  return (
    <div
      className={`
        card border-l-4 transition-all duration-200
        ${task.completed ? 'bg-gray-50 opacity-75' : 'bg-white'}
        ${task.priority === 'high' ? 'border-l-red-500' : 
          task.priority === 'medium' ? 'border-l-yellow-500' : 'border-l-green-500'}
      `}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => toggleTaskComplete(selectedDate, task.id)}
          className={`
            mt-1 w-5 h-5 rounded border-2 flex items-center justify-center
            transition-all duration-200 flex-shrink-0
            ${task.completed 
              ? 'bg-green-500 border-green-500' 
              : 'border-gray-300 hover:border-green-500'
            }
          `}
        >
          {task.completed && <Check className="w-3 h-3 text-white" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h4 className={`font-semibold text-gray-800 ${task.completed ? 'line-through' : ''}`}>
              {task.title}
            </h4>
            <div className="flex gap-1 flex-shrink-0">
              <button
                onClick={() => onEdit(task)}
                className="p-1 hover:bg-gray-100 rounded transition-colors duration-200"
                title="Edit task"
              >
                <Edit2 className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={handleDelete}
                className="p-1 hover:bg-red-50 rounded transition-colors duration-200"
                title="Delete task"
              >
                <Trash2 className="w-4 h-4 text-red-500" />
              </button>
            </div>
          </div>

          {task.description && (
            <p className={`text-sm text-gray-600 mb-2 ${task.completed ? 'line-through' : ''}`}>
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {task.time && (
              <span className="flex items-center gap-1 text-gray-600">
                <Clock className="w-3 h-3" />
                {formatTime(task.time)}
              </span>
            )}

            <span className={`px-2 py-1 rounded border ${getCategoryColor(task.category)}`}>
              {task.category}
            </span>

            <span className={`flex items-center gap-1 ${getPriorityColor(task.priority)}`}>
              <Flag className="w-3 h-3" />
              {task.priority}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskCard