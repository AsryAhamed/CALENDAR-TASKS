import { useState } from 'react'
import { Plus } from 'lucide-react'
import TaskCard from './TaskCard'
import TaskForm from './TaskForm'
import { useTask } from '../context/TaskContext'
import { formatDateLong } from '../utils/dateUtils'

const TaskList = ({ selectedDate, filter }) => {
  const { getTasksForDay } = useTask()
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const tasks = getTasksForDay(selectedDate)
  
  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed
    if (filter === 'pending') return !task.completed
    return true
  })

  const handleEdit = (task) => {
    setEditingTask(task)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingTask(null)
  }

  return (
    <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
      <div className="mb-4 sticky top-0 bg-white z-10 pb-3">
        <h3 className="text-lg font-bold text-gray-800 mb-1">
          {formatDateLong(selectedDate)}
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
        </p>
        
        <button
          onClick={() => setShowForm(true)}
          className="w-full flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg transition-colors duration-200"
        >
          <Plus className="w-5 h-5" />
          Add Task
        </button>
      </div>

      {showForm && (
        <div className="mb-4 slide-in">
          <TaskForm
            selectedDate={selectedDate}
            onClose={handleCloseForm}
            editingTask={editingTask}
          />
        </div>
      )}

      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <p>No tasks for this day</p>
            <p className="text-sm">Click "Add Task" to create one</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              selectedDate={selectedDate}
              onEdit={handleEdit}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default TaskList