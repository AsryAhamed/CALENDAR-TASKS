export const getDaysInMonth = (date) => {
  const year = date.getFullYear()
  const month = date.getMonth()
  return new Date(year, month + 1, 0).getDate()
}

export const getFirstDayOfMonth = (date) => {
  const year = date.getFullYear()
  const month = date.getMonth()
  return new Date(year, month, 1).getDay()
}

export const formatDate = (date) => {
  return date.toISOString().split('T')[0]
}

export const isSameDay = (date1, date2) => {
  return formatDate(date1) === formatDate(date2)
}

export const isToday = (date) => {
  return isSameDay(date, new Date())
}

export const getMonthName = (date) => {
  return date.toLocaleString('default', { month: 'long' })
}

export const getYear = (date) => {
  return date.getFullYear()
}

export const formatTime = (timeString) => {
  if (!timeString) return ''
  const [hours, minutes] = timeString.split(':')
  const hour = parseInt(hours)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour % 12 || 12
  return `${displayHour}:${minutes} ${ampm}`
}

export const formatDateLong = (date) => {
  return date.toLocaleDateString('default', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}