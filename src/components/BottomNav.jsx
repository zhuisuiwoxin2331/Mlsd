import { Link, useLocation } from 'react-router-dom'

const BottomNav = () => {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  const navItems = [
    { path: '/', icon: '🏠', label: '首页' },
    { path: '/todo', icon: '✅', label: '待办' },
    { path: '/habits', icon: '🎯', label: '习惯' },
    { path: '/diary', icon: '📝', label: '日记' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 z-50 shadow-lg">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center py-3 px-4 rounded-xl transition-all duration-200 active:scale-95 ${
              isActive(item.path)
                ? 'text-rose-400 bg-rose-50'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <span className="text-2xl mb-0.5">{item.icon}</span>
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default BottomNav
