import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react'
import { getMonthName, getYear } from '../utils/dateUtils'

const DateNavigation = ({ currentDate, onPrevMonth, onNextMonth, onToday }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-bold text-gray-800">
        {getMonthName(currentDate)} {getYear(currentDate)}
      </h2>
      
      <div className="flex gap-2">
        <button
          onClick={onToday}
          className="flex items-center gap-2 px-4 py-2 bg-primary-100 hover:bg-primary-200 text-primary-700 rounded-lg transition-colors duration-200"
        >
          <Calendar className="w-4 h-4" />
          Today
        </button>
        
        <button
          onClick={onPrevMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        
        <button
          onClick={onNextMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          aria-label="Next month"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>
  )
}

export default DateNavigation