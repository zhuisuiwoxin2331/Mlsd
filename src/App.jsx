import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import BottomNav from './components/BottomNav'
import Dashboard from './pages/Dashboard'
import TodoList from './pages/TodoList'
import Habits from './pages/Habits'
import Diary from './pages/Diary'
import { StorageProvider } from './contexts/StorageContext'

function App() {
  return (
    <StorageProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 pb-20">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/todo" element={<TodoList />} />
            <Route path="/habits" element={<Habits />} />
            <Route path="/diary" element={<Diary />} />
          </Routes>
          <BottomNav />
        </div>
      </Router>
    </StorageProvider>
  )
}

export default App
