import { useState } from 'react'
import Calendar from './components/Calendar'
import DateNavigation from './components/DateNavigation'
import TaskList from './components/TaskList'
import TaskFilter from './components/TaskFilter'
import { CalendarDays } from 'lucide-react'

function App() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [filter, setFilter] = useState('all') // all, completed, pending

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const handleToday = () => {
    const today = new Date()
    setCurrentDate(today)
    setSelectedDate(today)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 slide-in">
          <div className="flex items-center justify-center gap-3 mb-2">
            <CalendarDays className="w-10 h-10 text-primary-600" />
            <h1 className="text-4xl font-bold text-gray-800">Calendar & Tasks</h1>
          </div>
          <p className="text-gray-600">Organize your day, one task at a time</p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-xl p-6 slide-in">
              <DateNavigation
                currentDate={currentDate}
                onPrevMonth={handlePrevMonth}
                onNextMonth={handleNextMonth}
                onToday={handleToday}
              />
              <Calendar
                currentDate={currentDate}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
              />
            </div>
          </div>

          {/* Tasks Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-xl p-6 slide-in sticky top-8">
              <TaskFilter filter={filter} onFilterChange={setFilter} />
              <TaskList selectedDate={selectedDate} filter={filter} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App