import { useState, useEffect } from 'react'
import { X, Save } from 'lucide-react'
import { useTask } from '../context/TaskContext'

const TaskForm = ({ selectedDate, onClose, editingTask }) => {
  const { addTask, updateTask } = useTask()
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    time: '',
    category: 'personal',
    priority: 'medium'
  })

  useEffect(() => {
    if (editingTask) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        title: editingTask.title || '',
        description: editingTask.description || '',
        time: editingTask.time || '',
        category: editingTask.category || 'personal',
        priority: editingTask.priority || 'medium'
      })
    }
  }, [editingTask])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.title.trim()) {
      alert('Please enter a task title')
      return
    }

    if (editingTask) {
      updateTask(selectedDate, editingTask.id, formData)
    } else {
      addTask(selectedDate, formData)
    }
    
    onClose()
  }

  const categories = [
    { value: 'work', label: 'Work', color: 'blue' },
    { value: 'personal', label: 'Personal', color: 'green' },
    { value: 'health', label: 'Health', color: 'red' },
    { value: 'other', label: 'Other', color: 'gray' }
  ]

  const priorities = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' }
  ]

  return (
    <div className="bg-gray-50 rounded-lg p-4 border-2 border-primary-200">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-lg font-bold text-gray-800">
          {editingTask ? 'Edit Task' : 'New Task'}
        </h4>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-200 rounded-lg transition-colors duration-200"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="input-field"
            placeholder="Enter task title"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="input-field min-h-[80px] resize-none"
            placeholder="Enter task description (optional)"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Time
          </label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="input-field"
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Priority
          </label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="input-field"
          >
            {priorities.map(p => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            className="flex-1 flex items-center justify-center gap-2 btn-primary"
          >
            <Save className="w-4 h-4" />
            {editingTask ? 'Update' : 'Save'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default TaskForm