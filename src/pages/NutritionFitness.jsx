import { useState } from 'react'
import { Apple, Dumbbell, Target, TrendingUp } from 'lucide-react'

const NutritionFitness = () => {
  const [activeTab, setActiveTab] = useState('nutrition')

  return (
    <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6 animate-fade-in px-1">
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Nutrition & Fitness
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-2">
          Get personalized meal plans and workout routines powered by AI
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('nutrition')}
            className={`px-4 sm:px-6 py-2 rounded-md font-medium transition-all duration-200 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95 ${
              activeTab === 'nutrition'
                ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Apple className="w-4 h-4 inline mr-2" />
            <span className="hidden xs:inline">Nutrition</span>
            <span className="xs:hidden">Nutrition</span>
          </button>
          <button
            onClick={() => setActiveTab('fitness')}
            className={`px-4 sm:px-6 py-2 rounded-md font-medium transition-all duration-200 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95 ${
              activeTab === 'fitness'
                ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Dumbbell className="w-4 h-4 inline mr-2" />
            <span className="hidden xs:inline">Fitness</span>
            <span className="xs:hidden">Fitness</span>
          </button>
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'nutrition' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          <div className="card p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
              Today&apos;s Meal Plan
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <div className="border-l-4 border-green-500 pl-3 sm:pl-4">
                <h3 className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">Breakfast</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Overnight oats with berries and nuts</p>
                <span className="text-xs sm:text-sm text-green-600 dark:text-green-400">320 calories</span>
              </div>
              <div className="border-l-4 border-blue-500 pl-3 sm:pl-4">
                <h3 className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">Lunch</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Quinoa salad with grilled chicken</p>
                <span className="text-xs sm:text-sm text-blue-600 dark:text-blue-400">450 calories</span>
              </div>
              <div className="border-l-4 border-purple-500 pl-3 sm:pl-4">
                <h3 className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">Dinner</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Baked salmon with roasted vegetables</p>
                <span className="text-xs sm:text-sm text-purple-600 dark:text-purple-400">380 calories</span>
              </div>
            </div>
          </div>

          <div className="card p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
              Nutrition Goals
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">Calories</span>
                  <span className="text-gray-900 dark:text-white font-medium text-sm sm:text-base">1150 / 1800</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2">
                  <div className="bg-green-500 h-1.5 sm:h-2 rounded-full" style={{ width: '64%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">Protein</span>
                  <span className="text-gray-900 dark:text-white font-medium text-sm sm:text-base">45g / 120g</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2">
                  <div className="bg-blue-500 h-1.5 sm:h-2 rounded-full" style={{ width: '37%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">Carbs</span>
                  <span className="text-gray-900 dark:text-white font-medium text-sm sm:text-base">140g / 180g</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2">
                  <div className="bg-yellow-500 h-1.5 sm:h-2 rounded-full" style={{ width: '78%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          <div className="card p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
              Today&apos;s Workout
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-3 sm:p-4 rounded-lg">
                <h3 className="font-medium text-gray-900 dark:text-white mb-2 text-sm sm:text-base">Upper Body Strength</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm sm:text-base">Focus on building upper body strength</p>
                <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Duration:</span>
                    <span className="ml-2 font-medium">30 min</span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Difficulty:</span>
                    <span className="ml-2 font-medium">Intermediate</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="font-medium text-sm sm:text-base">Push-ups</span>
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">3 sets × 12 reps</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="font-medium text-sm sm:text-base">Dumbbell Rows</span>
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">3 sets × 10 reps</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="font-medium text-sm sm:text-base">Shoulder Press</span>
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">3 sets × 8 reps</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
              Fitness Progress
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div>
                  <p className="font-medium text-green-900 dark:text-green-100 text-sm sm:text-base">Weekly Goal</p>
                  <p className="text-xs sm:text-sm text-green-600 dark:text-green-400">150 minutes of exercise</p>
                </div>
                <div className="text-right">
                  <p className="text-xl sm:text-2xl font-bold text-green-600">120</p>
                  <p className="text-xs text-green-500">minutes completed</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="metric-card p-3 sm:p-4">
                  <Target className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">4</div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Workouts This Week</div>
                </div>
                <div className="metric-card p-3 sm:p-4">
                  <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mx-auto mb-2" />
                  <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">+12%</div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Strength Improvement</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default NutritionFitness
