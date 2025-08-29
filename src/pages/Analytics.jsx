import { useState, useMemo } from 'react'
import { useHealth } from '../contexts/HealthContext'
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Target,
  Activity,
  Scale,
  AlertTriangle,
  CheckCircle,
  Award,
  Zap,
  Heart
} from 'lucide-react'
import { format, subDays, eachDayOfInterval } from 'date-fns'

const Analytics = () => {
  const {
    dailyCheckins,
    weightHistory,
    medications,
    bloodPressure,
    calculateHealthScore,
    calculateBMI,
    getBloodPressureStatus
  } = useHealth()

  const [timeRange, setTimeRange] = useState('7d') // 7d, 30d, 90d

  const calculateStreak = (data, dateField) => {
    if (!data.length) return 0

    let streak = 0
    const today = new Date()

    for (let i = 0; i < 30; i++) {
      const checkDate = subDays(today, i)
      const hasEntry = data.some(item => {
        const itemDate = new Date(item[dateField])
        return format(itemDate, 'yyyy-MM-dd') === format(checkDate, 'yyyy-MM-dd')
      })

      if (hasEntry) {
        streak++
      } else {
        break
      }
    }

    return streak
  }

  // Calculate analytics data
  const analyticsData = useMemo(() => {
    const now = new Date()
    let days = 7
    switch (timeRange) {
      case '30d': days = 30; break
      case '90d': days = 90; break
      default: days = 7
    }

    const startDate = subDays(now, days - 1)
    const dateRange = eachDayOfInterval({ start: startDate, end: now })

    // Health score trends
    const healthScoreData = dateRange.map(date => {
      const dateStr = format(date, 'yyyy-MM-dd')
      const checkin = dailyCheckins.find(c => c.date === dateStr)
      return {
        date: format(date, 'MMM dd'),
        score: checkin ? calculateHealthScore() : null,
        day: format(date, 'd')
      }
    }).filter(d => d.score !== null)

    // Weight trends
    const weightData = weightHistory
      .filter(w => new Date(w.date) >= startDate)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .map(w => ({
        date: format(new Date(w.date), 'MMM dd'),
        weight: w.weight,
        bmi: calculateBMI(w.weight, null) // BMI calculation would need height
      }))

    // Blood pressure trends
    const bpData = bloodPressure
      .filter(bp => new Date(bp.date) >= startDate)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .map(bp => ({
        date: format(new Date(bp.date), 'MMM dd'),
        systolic: bp.systolic,
        diastolic: bp.diastolic,
        pulse: bp.pulse,
        status: getBloodPressureStatus(bp.systolic, bp.diastolic).status
      }))

    // Calculate averages and insights
    const avgHealthScore = healthScoreData.length > 0
      ? Math.round(healthScoreData.reduce((sum, d) => sum + d.score, 0) / healthScoreData.length)
      : 0

    const avgWeight = weightData.length > 0
      ? (weightData.reduce((sum, d) => sum + d.weight, 0) / weightData.length).toFixed(1)
      : 0

    const avgSystolic = bpData.length > 0
      ? Math.round(bpData.reduce((sum, d) => sum + d.systolic, 0) / bpData.length)
      : 0

    const avgDiastolic = bpData.length > 0
      ? Math.round(bpData.reduce((sum, d) => sum + d.diastolic, 0) / bpData.length)
      : 0

    // Calculate trends
    const weightTrend = weightData.length >= 2
      ? weightData[weightData.length - 1].weight - weightData[0].weight
      : 0

    const healthScoreTrend = healthScoreData.length >= 2
      ? healthScoreData[healthScoreData.length - 1].score - healthScoreData[0].score
      : 0

    // Calculate streaks
    const checkinStreak = calculateStreak(dailyCheckins, 'date')
    const medicationStreak = calculateStreak(medications.filter(m => m.taken), 'taken')

    // Calculate completion rates
    const totalDays = days
    const checkinsCompleted = dailyCheckins.filter(c =>
      new Date(c.date) >= startDate && new Date(c.date) <= now
    ).length
    const checkinCompletionRate = totalDays > 0 ? Math.round((checkinsCompleted / totalDays) * 100) : 0

    return {
      healthScoreData,
      weightData,
      bpData,
      avgHealthScore,
      avgWeight,
      avgSystolic,
      avgDiastolic,
      weightTrend,
      healthScoreTrend,
      checkinStreak,
      medicationStreak,
      checkinCompletionRate,
      timeRange: days
    }
  }, [dailyCheckins, weightHistory, bloodPressure, medications, timeRange, calculateHealthScore, calculateBMI, getBloodPressureStatus])

  const getTimeRangeLabel = (range) => {
    switch (range) {
      case '7d': return 'Last 7 days'
      case '30d': return 'Last 30 days'
      case '90d': return 'Last 90 days'
      default: return 'Last 7 days'
    }
  }

  const insights = [
    {
      title: 'Health Score Trend',
      value: `${analyticsData.healthScoreTrend > 0 ? '+' : ''}${analyticsData.healthScoreTrend}`,
      icon: analyticsData.healthScoreTrend >= 0 ? TrendingUp : TrendingDown,
      color: analyticsData.healthScoreTrend >= 0 ? 'text-green-600' : 'text-red-600',
      bgColor: analyticsData.healthScoreTrend >= 0 ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20',
      description: analyticsData.healthScoreTrend >= 0 ? 'Your health score is improving!' : 'Consider focusing on daily check-ins'
    },
    {
      title: 'Consistency Score',
      value: `${analyticsData.checkinCompletionRate}%`,
      icon: Target,
      color: analyticsData.checkinCompletionRate >= 80 ? 'text-green-600' : analyticsData.checkinCompletionRate >= 60 ? 'text-yellow-600' : 'text-red-600',
      bgColor: analyticsData.checkinCompletionRate >= 80 ? 'bg-green-50 dark:bg-green-900/20' : analyticsData.checkinCompletionRate >= 60 ? 'bg-yellow-50 dark:bg-yellow-900/20' : 'bg-red-50 dark:bg-red-900/20',
      description: analyticsData.checkinCompletionRate >= 80 ? 'Excellent consistency!' : 'Try to check in more regularly'
    },
    {
      title: 'Current Streak',
      value: `${analyticsData.checkinStreak} days`,
      icon: Award,
      color: analyticsData.checkinStreak >= 7 ? 'text-purple-600' : analyticsData.checkinStreak >= 3 ? 'text-blue-600' : 'text-gray-600',
      bgColor: analyticsData.checkinStreak >= 7 ? 'bg-purple-50 dark:bg-purple-900/20' : analyticsData.checkinStreak >= 3 ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-gray-50 dark:bg-gray-900/20',
      description: analyticsData.checkinStreak >= 7 ? 'Amazing dedication!' : 'Keep building your streak'
    },
    {
      title: 'Data Points',
      value: `${analyticsData.healthScoreData.length + analyticsData.weightData.length + analyticsData.bpData.length}`,
      icon: Activity,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      description: 'Total health measurements tracked'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 animate-fade-in px-1">
      <div className="text-center">
        <div className="inline-flex p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full mb-3 sm:mb-4">
          <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Health Analytics
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-2">
          Comprehensive insights into your health trends and progress
        </p>
      </div>

      {/* Time Range Selector */}
      <div className="flex justify-center">
        <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          {[
            { value: '7d', label: '7 Days' },
            { value: '30d', label: '30 Days' },
            { value: '90d', label: '90 Days' }
          ].map(range => (
            <button
              key={range.value}
              onClick={() => setTimeRange(range.value)}
              className={`px-4 py-2 rounded-md font-medium transition-all duration-200 text-sm sm:text-base touch-manipulation ${
                timeRange === range.value
                  ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Key Insights */}
      <div>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
          Key Insights ({getTimeRangeLabel(timeRange)})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {insights.map((insight, index) => {
            const Icon = insight.icon
            return (
              <div key={index} className="card p-4 sm:p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg ${insight.bgColor}`}>
                    <Icon className={`w-5 h-5 ${insight.color}`} />
                  </div>
                  <span className={`text-xl sm:text-2xl font-bold ${insight.color}`}>
                    {insight.value}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-medium text-gray-900 dark:text-white mb-1">
                  {insight.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-tight">
                  {insight.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Health Metrics Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div className="card p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Health Metrics Summary
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="flex items-center space-x-3">
                <Heart className="w-5 h-5 text-blue-600" />
                <span className="text-sm sm:text-base font-medium">Avg Health Score</span>
              </div>
              <span className="text-lg sm:text-xl font-bold text-blue-600">
                {analyticsData.avgHealthScore}
              </span>
            </div>

            {analyticsData.weightData.length > 0 && (
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Scale className="w-5 h-5 text-green-600" />
                  <span className="text-sm sm:text-base font-medium">Avg Weight</span>
                </div>
                <span className="text-lg sm:text-xl font-bold text-green-600">
                  {analyticsData.avgWeight}kg
                </span>
              </div>
            )}

            {analyticsData.bpData.length > 0 && (
              <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Activity className="w-5 h-5 text-red-600" />
                  <span className="text-sm sm:text-base font-medium">Avg Blood Pressure</span>
                </div>
                <span className="text-lg sm:text-xl font-bold text-red-600">
                  {analyticsData.avgSystolic}/{analyticsData.avgDiastolic}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-purple-600" />
                <span className="text-sm sm:text-base font-medium">Check-in Rate</span>
              </div>
              <span className="text-lg sm:text-xl font-bold text-purple-600">
                {analyticsData.checkinCompletionRate}%
              </span>
            </div>
          </div>
        </div>

        <div className="card p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Trends & Patterns
          </h2>
          <div className="space-y-4">
            {analyticsData.healthScoreTrend !== 0 && (
              <div className="flex items-center justify-between">
                <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Health Score Change</span>
                <div className={`flex items-center space-x-1 ${analyticsData.healthScoreTrend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {analyticsData.healthScoreTrend > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span className="font-medium">{Math.abs(analyticsData.healthScoreTrend)} points</span>
                </div>
              </div>
            )}

            {analyticsData.weightTrend !== 0 && (
              <div className="flex items-center justify-between">
                <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Weight Change</span>
                <div className={`flex items-center space-x-1 ${analyticsData.weightTrend < 0 ? 'text-green-600' : 'text-orange-600'}`}>
                  {analyticsData.weightTrend < 0 ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                  <span className="font-medium">{Math.abs(analyticsData.weightTrend).toFixed(1)}kg</span>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Check-in Streak</span>
              <div className="flex items-center space-x-1 text-blue-600">
                <Zap className="w-4 h-4" />
                <span className="font-medium">{analyticsData.checkinStreak} days</span>
              </div>
            </div>

            {analyticsData.medicationStreak > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Medication Adherence</span>
                <div className="flex items-center space-x-1 text-green-600">
                  <CheckCircle className="w-4 h-4" />
                  <span className="font-medium">{analyticsData.medicationStreak} days</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Data Activity Overview */}
      <div className="card p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Data Activity Overview
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="text-2xl font-bold text-blue-600 mb-1">{dailyCheckins.length}</div>
            <div className="text-xs sm:text-sm text-blue-700 dark:text-blue-300">Total Check-ins</div>
          </div>
          <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="text-2xl font-bold text-green-600 mb-1">{weightHistory.length}</div>
            <div className="text-xs sm:text-sm text-green-700 dark:text-green-300">Weight Entries</div>
          </div>
          <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <div className="text-2xl font-bold text-red-600 mb-1">{bloodPressure.length}</div>
            <div className="text-xs sm:text-sm text-red-700 dark:text-red-300">BP Readings</div>
          </div>
          <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <div className="text-2xl font-bold text-purple-600 mb-1">{medications.length}</div>
            <div className="text-xs sm:text-sm text-purple-700 dark:text-purple-300">Medications</div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card p-4 sm:p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
          AI Health Recommendations
        </h2>
        <div className="space-y-3">
          {analyticsData.checkinCompletionRate < 70 && (
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">Increase Check-in Frequency</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Regular health check-ins help maintain better health tracking consistency.</p>
              </div>
            </div>
          )}

          {analyticsData.healthScoreTrend < 0 && (
            <div className="flex items-start space-x-3">
              <TrendingDown className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">Focus on Wellness</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Consider incorporating more wellness activities and consistent sleep patterns.</p>
              </div>
            </div>
          )}

          {analyticsData.weightTrend > 1 && (
            <div className="flex items-start space-x-3">
              <Scale className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">Weight Management</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Consider consulting with a healthcare provider about your weight goals and nutrition plan.</p>
              </div>
            </div>
          )}

          {analyticsData.checkinStreak >= 7 && (
            <div className="flex items-start space-x-3">
              <Award className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">Excellent Progress!</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">You&apos;re maintaining great health habits. Keep up the amazing work!</p>
              </div>
            </div>
          )}

          {analyticsData.checkinCompletionRate >= 80 && analyticsData.healthScoreTrend >= 0 && (
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">Outstanding Health Management</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Your consistent health tracking is paying off. Consider setting new wellness goals!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Analytics
