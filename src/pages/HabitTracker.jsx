import { useState, useMemo } from 'react'
import { useHealth } from '../contexts/HealthContext'
import {
  Target,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  Flame,
  TrendingUp,
  Award,
  Zap,
  Star,
  Clock
} from 'lucide-react'
import { format, subDays, eachDayOfInterval, startOfWeek, endOfWeek } from 'date-fns'

const HabitTracker = () => {
  const { habits, addHabit, updateHabit, deleteHabit, toggleHabitCompletion } = useHealth()

  const [showAddForm, setShowAddForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'health',
    frequency: 'daily',
    targetStreak: 7,
    color: '#3B82F6'
  })

  const categories = [
    { value: 'health', label: 'Health & Wellness', color: '#3B82F6' },
    { value: 'fitness', label: 'Fitness & Exercise', color: '#10B981' },
    { value: 'nutrition', label: 'Nutrition', color: '#F59E0B' },
    { value: 'mindfulness', label: 'Mindfulness', color: '#8B5CF6' },
    { value: 'sleep', label: 'Sleep', color: '#06B6D4' },
    { value: 'productivity', label: 'Productivity', color: '#EF4444' },
    { value: 'social', label: 'Social', color: '#EC4899' },
    { value: 'other', label: 'Other', color: '#6B7280' }
  ]

  const frequencies = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekdays', label: 'Weekdays Only' },
    { value: 'weekends', label: 'Weekends Only' },
    { value: 'custom', label: 'Custom Days' }
  ]

  const handleSubmit = () => {
    if (!formData.name.trim()) return

    const habit = {
      ...formData,
      customDays: formData.frequency === 'custom' ? [] : null
    }

    if (editingId) {
      updateHabit({ ...habit, id: editingId })
      setEditingId(null)
    } else {
      addHabit(habit)
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      category: 'health',
      frequency: 'daily',
      targetStreak: 7,
      color: '#3B82F6'
    })
    setShowAddForm(false)
  }

  const handleEdit = (habit) => {
    setFormData(habit)
    setEditingId(habit.id)
    setShowAddForm(true)
  }

  const handleToggleCompletion = (habitId, date) => {
    toggleHabitCompletion(habitId, date)
  }

  const calculateStreak = (habit) => {
    const completions = habit.completions || []
    if (completions.length === 0) return 0

    let streak = 0
    const today = new Date()
    const sortedCompletions = completions.sort((a, b) => new Date(b) - new Date(a))

    for (let i = 0; i < 365; i++) {
      const checkDate = subDays(today, i)
      const dateStr = format(checkDate, 'yyyy-MM-dd')
      const isCompleted = sortedCompletions.includes(dateStr)

      if (isCompleted) {
        streak++
      } else {
        break
      }
    }

    return streak
  }

  const getCompletionRate = (habit) => {
    const completions = habit.completions || []
    const totalDays = Math.min(30, Math.max(1, completions.length || 1))
    return Math.round((completions.length / totalDays) * 100)
  }

  const isHabitCompletedToday = (habit) => {
    const today = format(new Date(), 'yyyy-MM-dd')
    return (habit.completions || []).includes(today)
  }

  const getWeekData = (habit) => {
    const weekStart = startOfWeek(new Date())
    const weekEnd = endOfWeek(new Date())
    const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd })

    return weekDays.map(date => {
      const dateStr = format(date, 'yyyy-MM-dd')
      const isCompleted = (habit.completions || []).includes(dateStr)
      const isToday = format(new Date(), 'yyyy-MM-dd') === dateStr

      return {
        date,
        dateStr,
        isCompleted,
        isToday,
        dayName: format(date, 'EEE')
      }
    })
  }

  const getCategoryColor = (category) => {
    const cat = categories.find(c => c.value === category)
    return cat ? cat.color : '#6B7280'
  }

  // Calculate overall stats
  const stats = useMemo(() => {
    const totalHabits = habits.length
    const completedToday = habits.filter(habit => isHabitCompletedToday(habit)).length
    const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0
    const longestStreak = Math.max(...habits.map(habit => calculateStreak(habit)), 0)
    const totalCompletions = habits.reduce((sum, habit) => sum + (habit.completions?.length || 0), 0)

    return {
      totalHabits,
      completedToday,
      completionRate,
      longestStreak,
      totalCompletions
    }
  }, [habits])

  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 animate-fade-in px-1">
      <div className="text-center">
        <div className="inline-flex p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full mb-3 sm:mb-4">
          <Target className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600 dark:text-orange-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Habit Tracker
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-2">
          Build healthy habits with streak tracking and progress monitoring
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="metric-card p-3 sm:p-4">
          <Target className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600 mx-auto mb-2" />
          <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
            {stats.totalHabits}
          </div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Active Habits</div>
        </div>

        <div className="metric-card p-3 sm:p-4">
          <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mx-auto mb-2" />
          <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
            {stats.completedToday}
          </div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Completed Today</div>
        </div>

        <div className="metric-card p-3 sm:p-4">
          <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 mx-auto mb-2" />
          <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
            {stats.longestStreak}
          </div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Best Streak</div>
        </div>

        <div className="metric-card p-3 sm:p-4">
          <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 mx-auto mb-2" />
          <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
            {stats.completionRate}%
          </div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-primary flex items-center justify-center space-x-2 py-2 px-4 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>{showAddForm ? 'Cancel' : 'Create New Habit'}</span>
        </button>
      </div>

      {/* Add/Edit Habit Form */}
      {showAddForm && (
        <div className="card p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {editingId ? 'Edit Habit' : 'Create New Habit'}
          </h2>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Habit Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                  placeholder="e.g., Drink 8 glasses of water"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Frequency
                </label>
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData(prev => ({ ...prev, frequency: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                >
                  {frequencies.map(freq => (
                    <option key={freq.value} value={freq.value}>{freq.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Streak (days)
                </label>
                <input
                  type="number"
                  min="1"
                  max="365"
                  value={formData.targetStreak}
                  onChange={(e) => setFormData(prev => ({ ...prev, targetStreak: parseInt(e.target.value) }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description (Optional)
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={2}
                className="input-field resize-none text-sm sm:text-base touch-manipulation"
                placeholder="Why is this habit important to you?"
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                onClick={resetForm}
                className="btn-secondary py-2 px-4 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={!formData.name.trim()}
                className="btn-primary py-2 px-6 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
              >
                {editingId ? 'Update' : 'Create'} Habit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Habits List */}
      {habits.length === 0 ? (
        <div className="card p-8 text-center">
          <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No habits created yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Start building healthy habits by creating your first habit tracker
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary touch-manipulation hover:scale-105 active:scale-95"
          >
            Create Your First Habit
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {habits.map((habit) => {
            const streak = calculateStreak(habit)
            const completionRate = getCompletionRate(habit)
            const isCompletedToday = isHabitCompletedToday(habit)
            const weekData = getWeekData(habit)
            const categoryColor = getCategoryColor(habit.category)

            return (
              <div key={habit.id} className="card p-4 sm:p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: habit.color || categoryColor }}
                      />
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white truncate">
                        {habit.name}
                      </h3>
                    </div>
                    {habit.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                        {habit.description}
                      </p>
                    )}
                    <div className="flex items-center space-x-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                      <span>{habit.frequency}</span>
                      <span>•</span>
                      <span>{habit.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 ml-2">
                    <button
                      onClick={() => handleEdit(habit)}
                      className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors touch-manipulation"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteHabit(habit.id)}
                      className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors touch-manipulation"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Week View */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">This Week</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {weekData.filter(d => d.isCompleted).length}/7 completed
                    </span>
                  </div>
                  <div className="flex justify-between">
                    {weekData.map((day) => (
                      <div
                        key={day.dateStr}
                        className={`flex flex-col items-center p-2 rounded-lg cursor-pointer transition-all touch-manipulation ${
                          day.isCompleted
                            ? 'bg-green-100 dark:bg-green-900/30'
                            : day.isToday
                            ? 'bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-300 dark:border-blue-600'
                            : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                        onClick={() => handleToggleCompletion(habit.id, day.dateStr)}
                      >
                        <span className={`text-xs font-medium mb-1 ${
                          day.isCompleted ? 'text-green-700 dark:text-green-300' :
                          day.isToday ? 'text-blue-700 dark:text-blue-300' :
                          'text-gray-600 dark:text-gray-400'
                        }`}>
                          {day.dayName}
                        </span>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          day.isCompleted ? 'bg-green-500' : 'bg-transparent'
                        }`}>
                          {day.isCompleted && <CheckCircle2 className="w-4 h-4 text-white" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span className="text-sm font-medium">{streak}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-medium">{completionRate}%</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggleCompletion(habit.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all touch-manipulation hover:scale-105 active:scale-95 ${
                      isCompletedToday
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    <CheckCircle2 className={`w-4 h-4 ${isCompletedToday ? 'text-green-600' : 'text-gray-400'}`} />
                    <span className="text-sm">{isCompletedToday ? 'Completed' : 'Mark Complete'}</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Habit Formation Tips */}
      <div className="card p-4 sm:p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Habit Formation Tips
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <Star className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">Start Small</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Begin with tiny habits that take less than 2 minutes to complete.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Zap className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">Stack Habits</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Attach new habits to existing routines to make them easier to remember.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Award className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">Track Progress</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Use the streak counter to stay motivated and celebrate milestones.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Clock className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">Be Consistent</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Focus on daily consistency rather than perfection.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HabitTracker
