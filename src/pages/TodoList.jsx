import { useState } from 'react'
import { useStorage } from '../contexts/StorageContext'
import Card from '../components/Card'

const TodoList = () => {
  const { todos, addTodo, toggleTodo, deleteTodo } = useStorage()
  const [text, setText] = useState('')
  const [category, setCategory] = useState('')
  const [priority, setPriority] = useState('low')
  const [filter, setFilter] = useState('all')

  const categories = ['工作', '学习', '生活', '健康']

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      addTodo({ text: text.trim(), category, priority })
      setText('')
      setCategory('')
      setPriority('low')
    }
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const groupedTodos = filteredTodos.reduce((acc, todo) => {
    const cat = todo.category || '未分类'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(todo)
    return acc
  }, {})

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-dark mb-4">待办清单</h1>

        <Card className="mb-4">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="添加新任务..."
              className="w-full p-3 border border-gray-200 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300"
            />
            <div className="flex gap-2 mb-3">
              {categories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(category === cat ? '' : cat)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    category === cat
                      ? 'bg-rose-100 text-rose-500'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex gap-2 mb-3">
              {['low', 'medium', 'high'].map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    priority === p
                      ? p === 'high'
                        ? 'bg-red-100 text-red-500'
                        : p === 'medium'
                        ? 'bg-yellow-100 text-yellow-600'
                        : 'bg-gray-100 text-gray-500'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {p === 'high' ? '高' : p === 'medium' ? '中' : '低'}优先级
                </button>
              ))}
            </div>
            <button
              type="submit"
              disabled={!text.trim()}
              className="w-full bg-rose-400 text-white py-3 rounded-xl font-medium hover:bg-rose-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              添加任务
            </button>
          </form>
        </Card>

        <div className="flex gap-2 mb-4">
          {['all', 'active', 'completed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === f
                  ? 'bg-white text-rose-400 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {f === 'all' ? '全部' : f === 'active' ? '进行中' : '已完成'}
            </button>
          ))}
        </div>

        {Object.keys(groupedTodos).length === 0 ? (
          <Card className="text-center py-8">
            <p className="text-text-light">还没有待办事项，添加一个吧~</p>
          </Card>
        ) : (
          Object.entries(groupedTodos).map(([cat, items]) => (
            <div key={cat} className="mb-4">
              <h3 className="text-sm font-medium text-text-light mb-2">{cat}</h3>
              <Card>
                <div className="space-y-2">
                  {items.map(todo => (
                    <div
                      key={todo.id}
                      className="flex items-center p-2 bg-gray-50 rounded-lg animate-slide-up"
                    >
                      <button
                        onClick={() => toggleTodo(todo.id)}
                        className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center transition-all ${
                          todo.completed
                            ? 'bg-emerald-400 border-emerald-400'
                            : 'border-gray-300 hover:border-rose-300'
                        }`}
                      >
                        {todo.completed && <span className="text-white text-sm">✓</span>}
                      </button>
                      <div className="flex-1">
                        <p
                          className={`text-sm ${
                            todo.completed ? 'text-gray-400 line-through' : 'text-text-dark'
                          }`}
                        >
                          {todo.text}
                        </p>
                        {todo.category && (
                          <span className="text-xs text-text-light">
                            {todo.category}
                          </span>
                        )}
                      </div>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full mr-2 ${
                          todo.priority === 'high'
                            ? 'bg-red-100 text-red-500'
                            : todo.priority === 'medium'
                            ? 'bg-yellow-100 text-yellow-600'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {todo.priority === 'high' ? '高' : todo.priority === 'medium' ? '中' : '低'}
                      </span>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="text-gray-400 hover:text-red-400 p-1"
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default TodoList