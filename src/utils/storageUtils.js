const STORAGE_KEY = 'calendar_tasks'

export const getTasks = () => {
  try {
    const tasks = localStorage.getItem(STORAGE_KEY)
    return tasks ? JSON.parse(tasks) : {}
  } catch (error) {
    console.error('Error reading tasks from localStorage:', error)
    return {}
  }
}

export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (error) {
    console.error('Error saving tasks to localStorage:', error)
  }
}

export const getTasksForDate = (date) => {
  const allTasks = getTasks()
  const dateKey = date.toISOString().split('T')[0]
  return allTasks[dateKey] || []
}

export const saveTaskForDate = (date, task) => {
  const allTasks = getTasks()
  const dateKey = date.toISOString().split('T')[0]
  
  if (!allTasks[dateKey]) {
    allTasks[dateKey] = []
  }
  
  allTasks[dateKey].push(task)
  saveTasks(allTasks)
}

export const updateTaskForDate = (date, taskId, updatedTask) => {
  const allTasks = getTasks()
  const dateKey = date.toISOString().split('T')[0]
  
  if (allTasks[dateKey]) {
    const taskIndex = allTasks[dateKey].findIndex(t => t.id === taskId)
    if (taskIndex !== -1) {
      allTasks[dateKey][taskIndex] = { ...allTasks[dateKey][taskIndex], ...updatedTask }
      saveTasks(allTasks)
    }
  }
}

export const deleteTaskForDate = (date, taskId) => {
  const allTasks = getTasks()
  const dateKey = date.toISOString().split('T')[0]
  
  if (allTasks[dateKey]) {
    allTasks[dateKey] = allTasks[dateKey].filter(t => t.id !== taskId)
    if (allTasks[dateKey].length === 0) {
      delete allTasks[dateKey]
    }
    saveTasks(allTasks)
  }
}

export const getTaskCountForDate = (date) => {
  const tasks = getTasksForDate(date)
  return tasks.length
}