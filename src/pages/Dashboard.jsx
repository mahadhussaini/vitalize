import { Link } from 'react-router-dom'
import { useHealth } from '../contexts/HealthContext'
import {
  Heart,
  Droplets,
  Moon,
  Utensils,
  CheckCircle,
  ArrowRight,
  Smile,
  Battery,
  Target,
  Scale,
  Pill,
  Shield,
  Activity
} from 'lucide-react'
import { format } from 'date-fns'

const Dashboard = () => {
  const {
    dailyCheckins,
    healthGoals,
    calculateHealthScore,
    weightHistory,
    medications,
    bloodPressure,
    emergencyContacts
  } = useHealth()

  const today = new Date().toISOString().split('T')[0]
  const todayCheckIn = dailyCheckins.find(checkin => checkin.date === today)
  const healthScore = calculateHealthScore()

  // Get recent check-ins for trend display
  const recentCheckins = dailyCheckins.slice(0, 7)

  // Get latest health data
  const latestWeight = weightHistory.length > 0 ? weightHistory[weightHistory.length - 1] : null
  const latestBP = bloodPressure.length > 0 ? bloodPressure[bloodPressure.length - 1] : null

  const quickActions = [
    {
      title: 'Daily Check-In',
      description: 'Log your mood, energy, and wellness metrics',
      href: '/check-in',
      icon: CheckCircle,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      completed: !!todayCheckIn
    },
    {
      title: 'Weight Tracker',
      description: 'Monitor weight, BMI, and progress toward goals',
      href: '/weight',
      icon: Scale,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      badge: latestWeight ? `${latestWeight.weight}kg` : null
    },
    {
      title: 'Medications',
      description: 'Track dosages, reminders, and medication history',
      href: '/medications',
      icon: Pill,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      badge: medications.length > 0 ? `${medications.length} meds` : null
    },
    {
      title: 'Blood Pressure',
      description: 'Monitor cardiovascular health and BP trends',
      href: '/blood-pressure',
      icon: Activity,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      badge: latestBP ? `${latestBP.systolic}/${latestBP.diastolic}` : null
    },
    {
      title: 'Emergency Info',
      description: 'Emergency contacts and medical information',
      href: '/emergency',
      icon: Shield,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      badge: emergencyContacts.length > 0 ? `${emergencyContacts.length} contacts` : null
    },
    {
      title: 'Symptom Checker',
      description: 'Get AI insights about symptoms you\'re experiencing',
      href: '/symptoms',
      icon: Heart,
      color: 'text-pink-600 dark:text-pink-400',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      title: 'Nutrition & Fitness',
      description: 'Track meals and get personalized workout plans',
      href: '/nutrition-fitness',
      icon: Utensils,
      color: 'text-indigo-600 dark:text-indigo-400',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      title: 'Wellness Tools',
      description: 'Meditation, breathing exercises, and mindfulness',
      href: '/wellness',
      icon: Heart,
      color: 'text-teal-600 dark:text-teal-400',
      bgColor: 'bg-teal-50 dark:bg-teal-900/20'
    }
  ]

  const todayMetrics = [
    {
      label: 'Mood',
      value: todayCheckIn?.mood || 0,
      max: 10,
      icon: Smile,
      color: 'text-yellow-600',
      unit: '/10'
    },
    {
      label: 'Energy',
      value: todayCheckIn?.energy || 0,
      max: 10,
      icon: Battery,
      color: 'text-green-600',
      unit: '/10'
    },
    {
      label: 'Sleep',
      value: todayCheckIn?.sleepHours || 0,
      max: healthGoals.sleepHours,
      icon: Moon,
      color: 'text-blue-600',
      unit: 'hrs'
    },
    {
      label: 'Water',
      value: todayCheckIn?.waterIntake || 0,
      max: healthGoals.waterIntake,
      icon: Droplets,
      color: 'text-cyan-600',
      unit: 'glasses'
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl p-4 sm:p-6 lg:p-8 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
          <div className="min-w-0 flex-1">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2">
              Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}! 👋
            </h1>
            <p className="text-primary-100 text-sm sm:text-base mb-3 sm:mb-4">
              {format(new Date(), 'EEEE, MMMM do, yyyy')}
            </p>
            {!todayCheckIn && (
              <Link
                to="/check-in"
                className="inline-flex items-center bg-white text-primary-600 px-3 sm:px-4 py-2 rounded-lg font-medium hover:bg-primary-50 transition-all duration-200 hover:scale-105 active:scale-95 text-sm sm:text-base"
              >
                Complete Today&apos;s Check-In
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            )}
          </div>
          <div className="text-center sm:text-right">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1">{healthScore}</div>
            <div className="text-primary-100 text-xs sm:text-sm">Health Score</div>
          </div>
        </div>
      </div>

      {/* Today's Metrics */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {todayMetrics.map((metric) => {
          const Icon = metric.icon
          const percentage = (metric.value / metric.max) * 100

          return (
            <div key={metric.label} className="metric-card p-3 sm:p-4">
              <div className={`inline-flex p-2 rounded-lg mb-2 sm:mb-3 ${metric.color} bg-gray-100 dark:bg-gray-700`}>
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {metric.value}
                <span className="text-xs sm:text-sm font-normal text-gray-500 dark:text-gray-400">
                  {metric.unit}
                </span>
              </div>
              <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-2 sm:mb-3">
                {metric.label}
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2">
                <div
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 ${
                    percentage >= 80 ? 'bg-green-500' :
                    percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Link
                key={action.title}
                to={action.href}
                className="card p-3 sm:p-4 hover:scale-105 transition-all duration-200 group touch-manipulation"
              >
                <div className="flex items-start justify-between gap-2 sm:gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center mb-2">
                      <div className={`p-1.5 sm:p-2 rounded-lg ${action.bgColor} ${action.color} flex-shrink-0`}>
                        <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
                      </div>
                      {(action.completed || action.badge) && (
                        <div className={`ml-1 sm:ml-2 inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-xs font-medium flex-shrink-0 ${
                          action.completed
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                            : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                        }`}>
                          {action.completed ? 'Completed' : action.badge}
                        </div>
                      )}
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-1 truncate">
                      {action.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-tight">
                      {action.description}
                    </p>
                  </div>
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors duration-200 flex-shrink-0 mt-0.5" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Recent Activity */}
      {recentCheckins.length > 0 && (
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
            Recent Activity
          </h2>
          <div className="card p-4 sm:p-6">
            <div className="space-y-3 sm:space-y-4">
              {recentCheckins.slice(0, 5).map((checkin) => (
                <div key={checkin.id} className="flex items-center justify-between py-2 sm:py-3 border-b border-gray-200 dark:border-gray-700 last:border-0 gap-3">
                  <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                    <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0" />
                    <span className="text-sm sm:text-base text-gray-900 dark:text-white truncate">
                      Daily check-in completed
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 flex-shrink-0">
                    {format(new Date(checkin.date), 'MMM do')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Health Tips */}
      <div className="card p-4 sm:p-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
        <div className="flex items-start space-x-3 sm:space-x-4">
          <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg flex-shrink-0">
            <Target className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Today&apos;s Health Tip
            </h3>
            <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              {healthScore >= 80
                ? "You're doing great! Keep maintaining your healthy habits and consider adding a new wellness activity to your routine."
                : healthScore >= 60
                ? "Good progress! Try to focus on improving your sleep schedule and water intake to boost your health score."
                : "Every small step counts! Start with one simple goal today - maybe drinking an extra glass of water or taking a 5-minute walk."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
