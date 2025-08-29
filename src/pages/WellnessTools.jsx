import { useState } from 'react'
import { Heart, Wind, Brain, Clock, Play, Pause, RotateCcw } from 'lucide-react'

const WellnessTools = () => {
  const [activeExercise, setActiveExercise] = useState(null)
  const [timer, setTimer] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  const wellnessActivities = [
    {
      id: 'breathing',
      title: '4-7-8 Breathing',
      description: 'A calming breathing technique to reduce stress and anxiety',
      duration: '5 minutes',
      icon: Wind,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      instructions: [
        'Sit comfortably with your back straight',
        'Exhale completely through your mouth',
        'Inhale through your nose for 4 counts',
        'Hold your breath for 7 counts',
        'Exhale through your mouth for 8 counts',
        'Repeat this cycle 3-4 times'
      ]
    },
    {
      id: 'meditation',
      title: 'Mindful Meditation',
      description: 'Focus on the present moment and clear your mind',
      duration: '10 minutes',
      icon: Brain,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      instructions: [
        'Find a quiet, comfortable place to sit',
        'Close your eyes and take deep breaths',
        'Focus on your breathing',
        'When thoughts arise, acknowledge them and return to breathing',
        'Start with 5 minutes and gradually increase',
        'End by slowly opening your eyes'
      ]
    },
    {
      id: 'gratitude',
      title: 'Gratitude Practice',
      description: 'Reflect on positive aspects of your life',
      duration: '5 minutes',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20',
      instructions: [
        'Think of three things you\'re grateful for today',
        'Reflect on why each one is meaningful to you',
        'Consider how they positively impact your life',
        'Feel the positive emotions associated with gratitude',
        'Write them down if you wish',
        'Carry this feeling with you throughout the day'
      ]
    },
    {
      id: 'bodycan',
      title: 'Body Scan',
      description: 'Progressive relaxation technique for physical awareness',
      duration: '15 minutes',
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      instructions: [
        'Lie down comfortably on your back',
        'Close your eyes and take deep breaths',
        'Start with your toes - notice any sensations',
        'Slowly move up through each part of your body',
        'Tense and then relax each muscle group',
        'End by taking a few deep breaths and slowly opening your eyes'
      ]
    }
  ]

  const motivationalQuotes = [
    "Take care of your body. It's the only place you have to live.",
    "Health is not about the weight you lose, but about the life you gain.",
    "Your body can stand almost anything. It's your mind you have to convince.",
    "The greatest revolution of our generation is the discovery that human beings, by changing the inner attitudes of their minds, can change the outer aspects of their lives.",
    "Self-care is not selfish. You cannot serve from an empty vessel."
  ]

  const [currentQuote] = useState(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)])

  return (
    <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6 animate-fade-in px-1">
      <div className="text-center">
        <div className="inline-flex p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full mb-3 sm:mb-4">
          <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 dark:text-purple-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Wellness & Mindfulness
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-2">
          Take a moment for your mental well-being with guided exercises
        </p>
      </div>

      {/* Daily Quote */}
      <div className="card p-4 sm:p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
        <div className="text-center">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Daily Inspiration
          </h2>
          <blockquote className="text-sm sm:text-base text-gray-700 dark:text-gray-300 italic leading-relaxed px-2">
            &ldquo;{currentQuote}&rdquo;
          </blockquote>
        </div>
      </div>

      {/* Wellness Activities */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {wellnessActivities.map((activity) => {
          const Icon = activity.icon
          const isActive = activeExercise === activity.id
          
          return (
            <div key={activity.id} className="card p-4 sm:p-6">
              <div className="flex items-start justify-between mb-3 sm:mb-4 gap-3">
                <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                  <div className={`p-2 rounded-lg ${activity.bgColor} flex-shrink-0`}>
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${activity.color}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white truncate">
                      {activity.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                      {activity.duration}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveExercise(isActive ? null : activity.id)}
                  className={`p-2 rounded-lg transition-all duration-200 touch-manipulation hover:scale-110 active:scale-95 flex-shrink-0 ${
                    isActive
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {isActive ? <Pause className="w-4 h-4 sm:w-5 sm:h-5" /> : <Play className="w-4 h-4 sm:w-5 sm:h-5" />}
                </button>
              </div>

              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4 leading-relaxed">
                {activity.description}
              </p>

              {isActive && (
                <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="font-medium text-gray-900 dark:text-white">Instructions:</h4>
                  <ol className="space-y-2">
                    {activity.instructions.map((instruction, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <span className="flex-shrink-0 w-6 h-6 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </span>
                        <span className="text-gray-700 dark:text-gray-300">{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Quick Mindfulness Timer */}
      <div className="card p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
          Mindfulness Timer
        </h2>
        <div className="text-center space-y-3 sm:space-y-4">
          <div className="text-3xl sm:text-4xl font-mono font-bold text-gray-900 dark:text-white">
            {Math.floor(timer / 60).toString().padStart(2, '0')}:
            {(timer % 60).toString().padStart(2, '0')}
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 sm:space-x-4">
            <button
              onClick={() => {
                setIsRunning(!isRunning)
                if (!isRunning) {
                  const interval = setInterval(() => {
                    setTimer(prev => prev + 1)
                  }, 1000)
                  // Store interval ID for cleanup
                  window.timerInterval = interval
                } else {
                  clearInterval(window.timerInterval)
                }
              }}
              className="btn-primary flex items-center justify-center space-x-2 py-3 sm:py-2 touch-manipulation hover:scale-105 active:scale-95"
            >
              {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span className="text-sm sm:text-base">{isRunning ? 'Pause' : 'Start'}</span>
            </button>
            <button
              onClick={() => {
                setTimer(0)
                setIsRunning(false)
                clearInterval(window.timerInterval)
              }}
              className="btn-secondary flex items-center justify-center space-x-2 py-3 sm:py-2 touch-manipulation hover:scale-105 active:scale-95"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="text-sm sm:text-base">Reset</span>
            </button>
          </div>
          <div className="flex justify-center gap-2 sm:space-x-2">
            {[5, 10, 15, 20].map(minutes => (
              <button
                key={minutes}
                onClick={() => setTimer(minutes * 60)}
                className="px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-all duration-200 touch-manipulation hover:scale-105 active:scale-95"
              >
                {minutes}m
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Daily Reminders */}
      <div className="card p-4 sm:p-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
          Wellness Reminders
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <div className="text-center p-3 sm:p-4 bg-white dark:bg-gray-800 rounded-lg">
            <div className="text-xl sm:text-2xl mb-2">💧</div>
            <p className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">Stay Hydrated</p>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Drink water every hour</p>
          </div>
          <div className="text-center p-3 sm:p-4 bg-white dark:bg-gray-800 rounded-lg">
            <div className="text-xl sm:text-2xl mb-2">🧘</div>
            <p className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">Take Breaks</p>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">5-minute break every hour</p>
          </div>
          <div className="text-center p-3 sm:p-4 bg-white dark:bg-gray-800 rounded-lg">
            <div className="text-xl sm:text-2xl mb-2">🚶</div>
            <p className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">Move Around</p>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Stretch or walk regularly</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WellnessTools
