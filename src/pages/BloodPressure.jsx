import { useState } from 'react'
import { useHealth } from '../contexts/HealthContext'
import {
  Heart,
  Plus,
  TrendingUp,
  Activity,
  AlertTriangle,
  Info,
  BarChart3,
  Calendar
} from 'lucide-react'
import { format } from 'date-fns'

const BloodPressure = () => {
  const { bloodPressure, addBloodPressure, getBloodPressureStatus } = useHealth()

  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    systolic: '',
    diastolic: '',
    pulse: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  })

  const handleAddReading = () => {
    if (formData.systolic && formData.diastolic && formData.pulse) {
      addBloodPressure(
        parseInt(formData.systolic),
        parseInt(formData.diastolic),
        parseInt(formData.pulse),
        formData.date
      )
      setFormData({
        systolic: '',
        diastolic: '',
        pulse: '',
        date: new Date().toISOString().split('T')[0],
        notes: ''
      })
      setShowAddForm(false)
    }
  }

  const latestReading = bloodPressure.length > 0 ? bloodPressure[bloodPressure.length - 1] : null
  const status = latestReading ? getBloodPressureStatus(latestReading.systolic, latestReading.diastolic) : null

  const recentReadings = bloodPressure.slice(-7).reverse()

  // Calculate averages
  const avgSystolic = bloodPressure.length > 0
    ? Math.round(bloodPressure.reduce((sum, reading) => sum + reading.systolic, 0) / bloodPressure.length)
    : 0
  const avgDiastolic = bloodPressure.length > 0
    ? Math.round(bloodPressure.reduce((sum, reading) => sum + reading.diastolic, 0) / bloodPressure.length)
    : 0


  const getStatusColor = (status) => {
    switch (status) {
      case 'Normal': return 'text-green-600 bg-green-100 dark:bg-green-900/20'
      case 'Elevated': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20'
      case 'High Stage 1': return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20'
      case 'High Stage 2': return 'text-red-600 bg-red-100 dark:bg-red-900/20'
      case 'Low': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20'
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20'
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6 animate-fade-in px-1">
      <div className="text-center">
        <div className="inline-flex p-3 bg-red-100 dark:bg-red-900/20 rounded-full mb-3 sm:mb-4">
          <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 dark:text-red-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Blood Pressure Tracker
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-2">
          Monitor your blood pressure readings and track cardiovascular health
        </p>
      </div>

      {/* Latest Reading & Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="metric-card p-3 sm:p-4">
          <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 mx-auto mb-2" />
          <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
            {latestReading ? `${latestReading.systolic}/${latestReading.diastolic}` : 'No data'}
          </div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Latest Reading</div>
        </div>

        <div className="metric-card p-3 sm:p-4">
          <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 mx-auto mb-2" />
          <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
            {latestReading ? `${latestReading.pulse} bpm` : 'No data'}
          </div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Heart Rate</div>
        </div>

        <div className="metric-card p-3 sm:p-4">
          <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mx-auto mb-2" />
          <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
            {avgSystolic}/{avgDiastolic}
          </div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Average BP</div>
        </div>

        <div className="metric-card p-3 sm:p-4">
          <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${status ? getStatusColor(status.status) : 'text-gray-600 bg-gray-100 dark:bg-gray-900/20'}`}>
            {status ? status.status : 'No data'}
          </div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">Status</div>
        </div>
      </div>

      {/* Add Reading */}
      <div className="card p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
            Add Blood Pressure Reading
          </h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-primary flex items-center justify-center space-x-2 py-2 px-4 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>{showAddForm ? 'Cancel' : 'Add Reading'}</span>
          </button>
        </div>

        {showAddForm && (
          <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Systolic (mmHg)
                </label>
                <input
                  type="number"
                  min="70"
                  max="250"
                  value={formData.systolic}
                  onChange={(e) => setFormData(prev => ({ ...prev, systolic: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                  placeholder="120"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Diastolic (mmHg)
                </label>
                <input
                  type="number"
                  min="40"
                  max="150"
                  value={formData.diastolic}
                  onChange={(e) => setFormData(prev => ({ ...prev, diastolic: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                  placeholder="80"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Pulse (bpm)
                </label>
                <input
                  type="number"
                  min="40"
                  max="200"
                  value={formData.pulse}
                  onChange={(e) => setFormData(prev => ({ ...prev, pulse: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                  placeholder="72"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Notes (Optional)
                </label>
                <input
                  type="text"
                  value={formData.notes}
                  onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                  className="input-field text-sm sm:text-base touch-manipulation"
                  placeholder="e.g., After exercise, before medication"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleAddReading}
                disabled={!formData.systolic || !formData.diastolic || !formData.pulse}
                className="btn-primary py-2 px-6 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
              >
                Save Reading
              </button>
            </div>
          </div>
        )}
      </div>

      {/* BP Categories Guide */}
      <div className="card p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Blood Pressure Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="text-sm font-medium text-green-900 dark:text-green-100">Normal</div>
            <div className="text-xs text-green-700 dark:text-green-300">&lt; 120 / &lt; 80</div>
          </div>
          <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <div className="text-sm font-medium text-yellow-900 dark:text-yellow-100">Elevated</div>
            <div className="text-xs text-yellow-700 dark:text-yellow-300">120-129 / &lt; 80</div>
          </div>
          <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <div className="text-sm font-medium text-orange-900 dark:text-orange-100">High (Stage 1)</div>
            <div className="text-xs text-orange-700 dark:text-orange-300">130-139 / 80-89</div>
          </div>
          <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <div className="text-sm font-medium text-red-900 dark:text-red-100">High (Stage 2)</div>
            <div className="text-xs text-red-700 dark:text-red-300">≥ 140 / ≥ 90</div>
          </div>
          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="text-sm font-medium text-blue-900 dark:text-blue-100">Low</div>
            <div className="text-xs text-blue-700 dark:text-blue-300">&lt; 90 / &lt; 60</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">Crisis</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">&gt; 180 / &gt; 120</div>
          </div>
        </div>
      </div>

      {/* Recent Readings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div className="card p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Recent Readings
          </h2>
          {recentReadings.length > 0 ? (
            <div className="space-y-3">
              {recentReadings.map((reading) => {
                const status = getBloodPressureStatus(reading.systolic, reading.diastolic)
                return (
                  <div key={reading.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-4 h-4 text-gray-500 flex-shrink-0" />
                      <div>
                        <div className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">
                          {reading.systolic}/{reading.diastolic} mmHg
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {format(new Date(reading.date), 'MMM dd, yyyy')}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {reading.pulse} bpm
                      </div>
                      <div className={`text-xs px-2 py-1 rounded-full ${getStatusColor(status.status)}`}>
                        {status.status}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No blood pressure readings yet</p>
              <p className="text-sm text-gray-400 dark:text-gray-500">Start tracking to monitor your cardiovascular health</p>
            </div>
          )}
        </div>

        {/* Health Tips */}
        <div className="card p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Health Tips
          </h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Monitor Regularly</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">Check your BP at the same time each day for consistent readings.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Seek Medical Help</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">If readings are consistently high, consult your healthcare provider.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Heart className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Lifestyle Factors</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">Exercise, diet, and stress management can help maintain healthy BP.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trend Chart Placeholder */}
      <div className="card p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
            Blood Pressure Trends
          </h2>
          <BarChart3 className="w-5 h-5 text-gray-500" />
        </div>
        <div className="h-48 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="text-center">
            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500 dark:text-gray-400">Trend analysis coming soon</p>
            <p className="text-sm text-gray-400 dark:text-gray-500">Visualize your BP patterns over time</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BloodPressure
