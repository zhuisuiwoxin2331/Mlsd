import { useState } from 'react'
import { useStorage } from '../contexts/StorageContext'
import Card from '../components/Card'

const Habits = () => {
  const { habits, toggleHabit, getTodayStr } = useStorage()
  const [selectedMonth, setSelectedMonth] = useState(new Date())
  const today = getTodayStr()

  const getCalendarDays = () => {
    const year = selectedMonth.getFullYear()
    const month = selectedMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const days = []

    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null)
    }

    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i))
    }

    return days
  }

  const calendarDays = getCalendarDays()
  const weekDays = ['日', '一', '二', '三', '四', '五', '六']

  const changeMonth = (delta) => {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + delta, 1))
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-dark mb-4">习惯打卡</h1>

        <div className="space-y-3 mb-6">
          {habits.map(habit => {
            const isCompletedToday = habit.history.includes(today)
            return (
              <Card key={habit.id} bgColor={isCompletedToday ? 'bg-soft-green' : 'bg-white'}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-3xl mr-3">{habit.emoji}</span>
                    <div>
                      <h3 className="font-medium text-text-dark">{habit.name}</h3>
                      <p className="text-sm text-text-light">
                        连续 <span className="text-emerald-500 font-semibold">{habit.streak}</span> 天
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleHabit(habit.id, today)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      isCompletedToday
                        ? 'bg-emerald-400 text-white'
                        : 'bg-gray-100 text-gray-400 hover:bg-emerald-100 hover:text-emerald-400'
                    }`}
                  >
                    {isCompletedToday ? '✓' : '+'}
                  </button>
                </div>
              </Card>
            )
          })}
        </div>

        <Card>
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() => changeMonth(-1)}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              ←
            </button>
            <h2 className="font-semibold text-text-dark">
              {selectedMonth.getFullYear()}年{selectedMonth.getMonth() + 1}月
            </h2>
            <button
              onClick={() => changeMonth(1)}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              →
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekDays.map(day => (
              <div key={day} className="text-center text-xs text-text-light py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((date, index) => {
              if (!date) {
                return <div key={index} className="aspect-square" />
              }

              const dateStr = date.toISOString().split('T')[0]
              const isToday = dateStr === today
              const completedCount = habits.filter(h => h.history.includes(dateStr)).length
              const hasCompletedAll = completedCount === habits.length && habits.length > 0

              return (
                <div
                  key={index}
                  className={`aspect-square flex flex-col items-center justify-center rounded-lg text-sm ${
                    isToday
                      ? 'bg-rose-100 text-rose-500 font-bold'
                      : hasCompletedAll
                      ? 'bg-emerald-100 text-emerald-600'
                      : completedCount > 0
                      ? 'bg-emerald-50 text-emerald-500'
                      : 'text-text-dark'
                  }`}
                >
                  {date.getDate()}
                  {completedCount > 0 && (
                    <div className="w-1 h-1 rounded-full bg-emerald-400 mt-0.5" />
                  )}
                </div>
              )
            })}
          </div>

          <div className="flex justify-center gap-4 mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-emerald-400 mr-2" />
              <span className="text-xs text-text-light">已完成</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-rose-400 mr-2" />
              <span className="text-xs text-text-light">今天</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Habits