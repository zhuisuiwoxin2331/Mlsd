import { createContext, useContext, useState, useEffect } from 'react'

// 创建上下文
const StorageContext = createContext()

// 自定义Hook，方便使用上下文
export const useStorage = () => {
  const context = useContext(StorageContext)
  if (!context) {
    throw new Error('useStorage must be used within a StorageProvider')
  }
  return context
}

// Provider组件
export const StorageProvider = ({ children }) => {
  // 待办事项数据
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })

  // 习惯打卡数据
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('habits')
    if (saved) {
      return JSON.parse(saved)
    }
    // 默认习惯
    return [
      { id: 1, name: '早起', emoji: '🌅', streak: 0, history: [] },
      { id: 2, name: '喝水', emoji: '💧', streak: 0, history: [] },
      { id: 3, name: '运动', emoji: '🏃', streak: 0, history: [] },
      { id: 4, name: '看书', emoji: '📚', streak: 0, history: [] },
      { id: 5, name: '早睡', emoji: '😴', streak: 0, history: [] },
    ]
  })

  // 心情日记数据
  const [diaries, setDiaries] = useState(() => {
    const saved = localStorage.getItem('diaries')
    return saved ? JSON.parse(saved) : []
  })

  // 保存到localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits))
  }, [habits])

  useEffect(() => {
    localStorage.setItem('diaries', JSON.stringify(diaries))
  }, [diaries])

  // 待办事项操作
  const addTodo = (todo) => {
    setTodos([...todos, { ...todo, id: Date.now(), completed: false, createdAt: new Date().toISOString() }])
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // 习惯操作
  const toggleHabit = (habitId, date) => {
    setHabits(habits.map(habit => {
      if (habit.id !== habitId) return habit

      const history = [...habit.history]
      const dateIndex = history.indexOf(date)
      
      if (dateIndex > -1) {
        history.splice(dateIndex, 1)
      } else {
        history.push(date)
      }

      // 计算连续打卡天数
      const today = new Date()
      let streak = 0
      let checkDate = new Date(today)
      
      while (true) {
        const dateStr = checkDate.toISOString().split('T')[0]
        if (history.includes(dateStr)) {
          streak++
          checkDate.setDate(checkDate.getDate() - 1)
        } else {
          break
        }
      }

      return { ...habit, history, streak }
    }))
  }

  // 日记操作
  const addDiary = (diary) => {
    setDiaries([{ ...diary, id: Date.now(), date: new Date().toISOString() }, ...diaries])
  }

  const deleteDiary = (id) => {
    setDiaries(diaries.filter(diary => diary.id !== id))
  }

  // 获取今日日期字符串
  const getTodayStr = () => new Date().toISOString().split('T')[0]

  // 获取今日待办
  const getTodayTodos = () => {
    const today = getTodayStr()
    return todos.filter(todo => {
      const todoDate = new Date(todo.createdAt).toISOString().split('T')[0]
      return todoDate === today
    })
  }

  return (
    <StorageContext.Provider value={{
      todos, habits, diaries,
      addTodo, toggleTodo, deleteTodo,
      toggleHabit,
      addDiary, deleteDiary,
      getTodayStr, getTodayTodos
    }}>
      {children}
    </StorageContext.Provider>
  )
}
