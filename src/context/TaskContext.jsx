import { createContext, useContext, useState, useEffect } from 'react'
import { 
  getTasks, 
  // eslint-disable-next-line no-unused-vars
  saveTasks, 
  getTasksForDate, 
  saveTaskForDate, 
  updateTaskForDate, 
  deleteTaskForDate 
} from '../utils/storageUtils'

const TaskContext = createContext()

// eslint-disable-next-line react-refresh/only-export-components
export const useTask = () => {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTask must be used within TaskProvider')
  }
  return context
}

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState({})

  useEffect(() => {
    const loadedTasks = getTasks()
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTasks(loadedTasks)
  }, [])

  const addTask = (date, task) => {
    const newTask = {
      id: Date.now().toString(),
      ...task,
      completed: false,
      createdAt: new Date().toISOString()
    }
    
    saveTaskForDate(date, newTask)
    setTasks(getTasks())
  }

  const updateTask = (date, taskId, updatedData) => {
    updateTaskForDate(date, taskId, updatedData)
    setTasks(getTasks())
  }

  const deleteTask = (date, taskId) => {
    deleteTaskForDate(date, taskId)
    setTasks(getTasks())
  }

  const toggleTaskComplete = (date, taskId) => {
    const dateTasks = getTasksForDate(date)
    const task = dateTasks.find(t => t.id === taskId)
    if (task) {
      updateTaskForDate(date, taskId, { completed: !task.completed })
      setTasks(getTasks())
    }
  }

  const getTasksForDay = (date) => {
    return getTasksForDate(date)
  }

  return (
    <TaskContext.Provider value={{
      tasks,
      addTask,
      updateTask,
      deleteTask,
      toggleTaskComplete,
      getTasksForDay
    }}>
      {children}
    </TaskContext.Provider>
  )
}