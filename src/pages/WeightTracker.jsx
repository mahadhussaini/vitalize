import { useState } from 'react'
import { useHealth } from '../contexts/HealthContext'
import {
  Scale,
  TrendingDown,
  TrendingUp,
  Target,
  Plus,
  Calendar,
  BarChart3,
  Info
} from 'lucide-react'
import { format, subDays } from 'date-fns'

const WeightTracker = () => {
  const {
    weightHistory,
    userProfile,
    addWeightEntry,
    calculateBMI,
    getBMIStatus,
    healthGoals
  } = useHealth()

  const [weight, setWeight] = useState('')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [showAddForm, setShowAddForm] = useState(false)

  const handleAddWeight = () => {
    if (weight && parseFloat(weight) > 0) {
      addWeightEntry(weight, selectedDate)
      setWeight('')
      setShowAddForm(false)
    }
  }

  const currentWeight = weightHistory.length > 0 ? weightHistory[weightHistory.length - 1].weight : null
  const previousWeight = weightHistory.length > 1 ? weightHistory[weightHistory.length - 2].weight : null
  const weightChange = currentWeight && previousWeight ? currentWeight - previousWeight : 0

  const bmi = calculateBMI(currentWeight, userProfile.height)
  const bmiStatus = getBMIStatus(bmi)

  const targetWeight = userProfile.targetWeight || healthGoals.targetWeight
  const progressToGoal = targetWeight && currentWeight ? currentWeight - targetWeight : 0

  const recentEntries = weightHistory.slice(-7).reverse()

  // Generate weight data for the last 30 days for chart
  const chartData = []
  for (let i = 29; i >= 0; i--) {
    const date = subDays(new Date(), i)
    const dateStr = format(date, 'yyyy-MM-dd')
    const entry = weightHistory.find(w => w.date === dateStr)
    chartData.push({
      date: format(date, 'MMM dd'),
      weight: entry ? entry.weight : null,
      day: format(date, 'd')
    })
  }

  return (
    <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6 animate-fade-in px-1">
      <div className="text-center">
        <div className="inline-flex p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full mb-3 sm:mb-4">
          <Scale className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Weight Tracker
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-2">
          Monitor your weight progress and BMI with detailed insights
        </p>
      </div>

      {/* Weight Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="metric-card p-3 sm:p-4">
          <Scale className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 mx-auto mb-2" />
          <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
            {currentWeight ? `${currentWeight} kg` : 'No data'}
          </div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Current Weight</div>
        </div>

        <div className="metric-card p-3 sm:p-4">
          <div className={`inline-flex items-center space-x-1 ${weightChange > 0 ? 'text-red-600' : weightChange < 0 ? 'text-green-600' : 'text-gray-600'}`}>
            {weightChange > 0 ? <TrendingUp className="w-4 h-4" /> : weightChange < 0 ? <TrendingDown className="w-4 h-4" /> : null}
            <span className="text-lg sm:text-xl font-bold">
              {weightChange !== 0 ? `${Math.abs(weightChange).toFixed(1)} kg` : 'No change'}
            </span>
          </div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Change (last entry)</div>
        </div>

        <div className="metric-card p-3 sm:p-4">
          <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${bmiStatus.bgColor} ${bmiStatus.color}`}>
            {bmi || 'N/A'}
          </div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">BMI</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">{bmiStatus.status}</div>
        </div>

        <div className="metric-card p-3 sm:p-4">
          <Target className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 mx-auto mb-2" />
          <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
            {targetWeight ? `${targetWeight} kg` : 'Not set'}
          </div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            {progressToGoal !== 0 ? `${Math.abs(progressToGoal).toFixed(1)} kg ${progressToGoal > 0 ? 'to go' : 'over'}` : 'Target Weight'}
          </div>
        </div>
      </div>

      {/* Add Weight Entry */}
      <div className="card p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
            Add Weight Entry
          </h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-primary flex items-center justify-center space-x-2 py-2 px-4 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>{showAddForm ? 'Cancel' : 'Add Entry'}</span>
          </button>
        </div>

        {showAddForm && (
          <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="20"
                  max="300"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="input-field text-sm sm:text-base touch-manipulation"
                  placeholder="Enter your weight"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  max={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="input-field text-sm sm:text-base touch-manipulation"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                onClick={handleAddWeight}
                disabled={!weight || parseFloat(weight) <= 0}
                className="btn-primary py-2 px-6 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
              >
                Save Entry
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Weight History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Recent Entries */}
        <div className="card p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Recent Entries
          </h2>
          {recentEntries.length > 0 ? (
            <div className="space-y-3">
              {recentEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between py-2 px-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-sm sm:text-base text-gray-900 dark:text-white">
                      {format(new Date(entry.date), 'MMM dd, yyyy')}
                    </span>
                  </div>
                  <span className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">
                    {entry.weight} kg
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Scale className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No weight entries yet</p>
              <p className="text-sm text-gray-400 dark:text-gray-500">Start tracking your weight to see your progress</p>
            </div>
          )}
        </div>

        {/* BMI Information */}
        <div className="card p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
            BMI Information
          </h2>
          <div className="space-y-4">
            <div className={`p-4 rounded-lg ${bmiStatus.bgColor}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900 dark:text-white">Your BMI</span>
                <span className={`text-lg font-bold ${bmiStatus.color}`}>{bmi || 'N/A'}</span>
              </div>
              <div className={`text-sm ${bmiStatus.color} font-medium`}>{bmiStatus.status}</div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">BMI Categories</h3>
              <div className="space-y-1 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                <div>Underweight: &lt; 18.5</div>
                <div>Normal: 18.5 - 24.9</div>
                <div>Overweight: 25 - 29.9</div>
                <div>Obese: ≥ 30</div>
              </div>
            </div>

            {userProfile.height && (
              <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                <Info className="w-4 h-4" />
                <span>Based on height: {userProfile.height} cm</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Weight Trend Chart Placeholder */}
      <div className="card p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
            Weight Trend
          </h2>
          <BarChart3 className="w-5 h-5 text-gray-500" />
        </div>
        <div className="h-48 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="text-center">
            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500 dark:text-gray-400">Weight trend chart coming soon</p>
            <p className="text-sm text-gray-400 dark:text-gray-500">Track your progress over time</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeightTracker
