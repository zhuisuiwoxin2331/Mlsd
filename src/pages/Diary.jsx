import { useState } from 'react'
import { useStorage } from '../contexts/StorageContext'
import Card from '../components/Card'

const Diary = () => {
  const { diaries, addDiary, deleteDiary } = useStorage()
  const [content, setContent] = useState('')
  const [selectedMood, setSelectedMood] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const moods = [
    { emoji: '😊', label: '开心' },
    { emoji: '😌', label: '平静' },
    { emoji: '😢', label: '难过' },
    { emoji: '😤', label: '生气' },
    { emoji: '🤗', label: '感恩' },
    { emoji: '😴', label: '疲惫' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedMood && content.trim()) {
      addDiary({ mood: selectedMood, content: content.trim() })
      setContent('')
      setSelectedMood(null)
      setShowForm(false)
    }
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-text-dark">心情日记</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-rose-400 text-white px-4 py-2 rounded-xl font-medium hover:bg-rose-500 transition-colors"
          >
            {showForm ? '取消' : '写日记'}
          </button>
        </div>

        {showForm && (
          <Card className="mb-4 animate-slide-up">
            <form onSubmit={handleSubmit}>
              <p className="text-sm font-medium text-text-dark mb-3">
                今天心情怎么样？
              </p>
              <div className="flex justify-around mb-4">
                {moods.map(mood => (
                  <button
                    key={mood.emoji}
                    type="button"
                    onClick={() => setSelectedMood(mood.emoji)}
                    className={`text-3xl p-2 rounded-xl transition-all ${
                      selectedMood === mood.emoji
                        ? 'bg-soft-purple scale-110'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {mood.emoji}
                  </button>
                ))}
              </div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="记录今天的故事..."
                className="w-full p-3 border border-gray-200 rounded-xl mb-3 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-300"
              />
              <button
                type="submit"
                disabled={!selectedMood || !content.trim()}
                className="w-full bg-purple-400 text-white py-3 rounded-xl font-medium hover:bg-purple-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                保存日记
              </button>
            </form>
          </Card>
        )}

        {diaries.length === 0 ? (
          <Card className="text-center py-8">
            <p className="text-text-light">还没有日记，记录一下今天的心情吧~</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {diaries.map(diary => (
              <Card key={diary.id} className="animate-slide-up">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center">
                    <span className="text-3xl mr-2">{diary.mood}</span>
                    <div>
                      <p className="text-sm text-text-dark">
                        {new Date(diary.date).toLocaleDateString('zh-CN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          weekday: 'long',
                        })}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteDiary(diary.id)}
                    className="text-gray-400 hover:text-red-400 p-1"
                  >
                    🗑️
                  </button>
                </div>
                <p className="text-text-dark">{diary.content}</p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Diary
