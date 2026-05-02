import { Link } from 'react-router-dom'
import { useStorage } from '../contexts/StorageContext'
import Card from '../components/Card'

const Dashboard = () => {
  const { getTodayTodos, habits, diaries, getTodayStr } = useStorage()
  const todayTodos = getTodayTodos()
  const completedTodos = todayTodos.filter(todo => todo.completed)
  const today = getTodayStr()

  const completedHabits = habits.filter(habit => habit.history.includes(today)).length

  const latestDiary = diaries[0]

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="mb-6 animate-slide-up">
        <h1 className="text-2xl font-bold text-text-dark mb-1">
          你好呀 ✨
        </h1>
        <p className="text-text-light">
          {new Date().toLocaleDateString('zh-CN', {
            weekday: 'long', month: 'long', day: 'numeric'
          })}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <Card bgColor="bg-soft-pink">
          <div className="text-center">
            <div className="text-3xl font-bold text-rose-400 mb-1">
              {completedTodos.length}/{todayTodos.length}
            </div>
            <div className="text-sm text-text-light">今日待办</div>
          </div>
        </Card>
        <Card bgColor="bg-soft-blue">
          <div className="text-center">
            <div className="text-3xl font-bold text-sky-400 mb-1">
              {completedHabits}/{habits.length}
            </div>
            <div className="text-sm text-text-light">今日习惯</div>
          </div>
        </Card>
      </div>

      <Card className="mb-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-text-dark">今日待办</h2>
          <Link to="/todo" className="text-sm text-rose-400 hover:text-rose-500">
            查看全部 →
          </Link>
        </div>
        <div className="space-y-2">
          {todayTodos.slice(0, 3).map(todo => (
            <div
              key={todo.id}
              className={`flex items-center p-2 rounded-lg ${
                todo.completed ? 'bg-gray-50' : 'bg-white'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                  todo.completed
                    ? 'bg-emerald-400 border-emerald-400'
                    : 'border-gray-300'
                }`}
              >
                {todo.completed && <span className="text-white text-xs">✓</span>}
              </div>
              <span
                className={`text-sm ${
                  todo.completed ? 'text-gray-400 line-through' : 'text-text-dark'
                }`}
              >
                {todo.text}
              </span>
              {todo.priority && (
                <span
                  className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
                    todo.priority === 'high'
                      ? 'bg-red-100 text-red-500'
                      : todo.priority === 'medium'
                      ? 'bg-yellow-100 text-yellow-600'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {todo.priority === 'high' ? '高' : todo.priority === 'medium' ? '中' : '低'}
                </span>
              )}
            </div>
          ))}
          {todayTodos.length === 0 && (
            <p className="text-center text-text-light text-sm py-4">
              今天还没有待办事项哦~
            </p>
          )}
        </div>
      </Card>

      <Card className="mb-4" bgColor="bg-soft-green">
        <Link to="/habits" className="block">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold text-text-dark">习惯打卡</h2>
            <span className="text-sm text-emerald-500">去打卡 →</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {habits.map(habit => (
              <div
                key={habit.id}
                className="flex items-center bg-white rounded-full px-3 py-1.5"
              >
                <span className="mr-1">{habit.emoji}</span>
                <span className="text-sm text-text-dark">{habit.name}</span>
                <span className="ml-2 text-xs text-emerald-500 font-medium">
                  {habit.streak}天
                </span>
              </div>
            ))}
          </div>
        </Link>
      </Card>

      <Card bgColor="bg-soft-purple">
        <Link to="/diary" className="block">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-semibold text-text-dark mb-1">心情日记</h2>
              {latestDiary ? (
                <div className="flex items-center">
                  <span className="text-2xl mr-2">{latestDiary.mood}</span>
                  <p className="text-sm text-text-light line-clamp-1">
                    {latestDiary.content}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-text-light">记录今天的心情吧~</p>
              )}
            </div>
            <span className="text-purple-400">📝</span>
          </div>
        </Link>
      </Card>
    </div>
  )
}

export default Dashboard