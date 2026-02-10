// eslint-disable-next-line no-unused-vars
import { getDaysInMonth, getFirstDayOfMonth, isSameDay, isToday, formatDate } from '../utils/dateUtils'
import { useTask } from '../context/TaskContext'

const Calendar = ({ currentDate, selectedDate, onSelectDate }) => {
  const { getTasksForDay } = useTask()
  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)
  
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  
  const handleDayClick = (day) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    onSelectDate(newDate)
  }

  const renderCalendarDays = () => {
    const days = []
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="aspect-square"></div>
      )
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
      const isSelected = isSameDay(date, selectedDate)
      const isTodayDate = isToday(date)
      const tasks = getTasksForDay(date)
      const taskCount = tasks.length
      // eslint-disable-next-line no-unused-vars
      const hasCompletedTasks = tasks.some(t => t.completed)
      
      days.push(
        <div
          key={day}
          onClick={() => handleDayClick(day)}
          className={`
            aspect-square p-2 border border-gray-200 rounded-lg cursor-pointer
            transition-all duration-200 hover:shadow-md hover:scale-105
            ${isSelected ? 'bg-primary-500 text-white ring-2 ring-primary-600' : 'bg-white hover:bg-gray-50'}
            ${isTodayDate && !isSelected ? 'ring-2 ring-primary-300' : ''}
          `}
        >
          <div className="h-full flex flex-col">
            <span className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-gray-700'}`}>
              {day}
            </span>
            
            {taskCount > 0 && (
              <div className="mt-auto flex flex-col gap-1">
                <div className={`text-xs ${isSelected ? 'text-white' : 'text-gray-600'}`}>
                  {taskCount} task{taskCount !== 1 ? 's' : ''}
                </div>
                <div className="flex gap-1">
                  {tasks.slice(0, 3).map((task, idx) => (
                    <div
                      key={idx}
                      className={`w-2 h-2 rounded-full ${
                        task.completed 
                          ? 'bg-green-500' 
                          : task.priority === 'high' 
                            ? 'bg-red-500' 
                            : task.priority === 'medium' 
                              ? 'bg-yellow-500' 
                              : 'bg-blue-500'
                      }`}
                    />
                  ))}
                  {taskCount > 3 && (
                    <span className={`text-xs ${isSelected ? 'text-white' : 'text-gray-500'}`}>
                      +{taskCount - 3}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )
    }
    
    return days
  }

  return (
    <div>
      {/* Week days header */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map(day => (
          <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
            {day}
          </div>
        ))}
      </div>
      
      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {renderCalendarDays()}
      </div>
    </div>
  )
}

export default Calendar