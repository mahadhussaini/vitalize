import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useHealth } from '../contexts/HealthContext'
import {
  Smile,
  Battery,
  Moon,
  Droplets,
  Activity,
  Utensils,
  CheckCircle,
  ArrowRight
} from 'lucide-react'

const DailyCheckIn = () => {
  const navigate = useNavigate()
  const { addDailyCheckIn, dailyCheckins } = useHealth()
  
  const today = new Date().toISOString().split('T')[0]
  const existingCheckIn = dailyCheckins.find(checkin => checkin.date === today)
  
  const [formData, setFormData] = useState({
    mood: existingCheckIn?.mood || 5,
    energy: existingCheckIn?.energy || 5,
    sleepHours: existingCheckIn?.sleepHours || 8,
    sleepQuality: existingCheckIn?.sleepQuality || 5,
    waterIntake: existingCheckIn?.waterIntake || 4,
    exerciseMinutes: existingCheckIn?.exerciseMinutes || 0,
    exerciseType: existingCheckIn?.exerciseType || '',
    meals: existingCheckIn?.meals || [],
    notes: existingCheckIn?.notes || '',
    symptoms: existingCheckIn?.symptoms || []
  })

  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const steps = [
    { id: 'mood', title: 'How are you feeling?', icon: Smile },
    { id: 'energy', title: 'Energy Level', icon: Battery },
    { id: 'sleep', title: 'Sleep Quality', icon: Moon },
    { id: 'hydration', title: 'Water Intake', icon: Droplets },
    { id: 'exercise', title: 'Physical Activity', icon: Activity },
    { id: 'nutrition', title: 'Meals & Nutrition', icon: Utensils },
    { id: 'summary', title: 'Summary & Notes', icon: CheckCircle }
  ]

  const moodOptions = [
    { value: 1, label: 'Very Low', emoji: '😢', color: 'text-red-600' },
    { value: 2, label: 'Low', emoji: '😔', color: 'text-red-400' },
    { value: 3, label: 'Below Average', emoji: '😐', color: 'text-orange-500' },
    { value: 4, label: 'Fair', emoji: '🙂', color: 'text-yellow-500' },
    { value: 5, label: 'Good', emoji: '😊', color: 'text-green-400' },
    { value: 6, label: 'Very Good', emoji: '😄', color: 'text-green-500' },
    { value: 7, label: 'Great', emoji: '😁', color: 'text-green-600' },
    { value: 8, label: 'Excellent', emoji: '🤩', color: 'text-blue-500' },
    { value: 9, label: 'Amazing', emoji: '🥰', color: 'text-purple-500' },
    { value: 10, label: 'Perfect', emoji: '🌟', color: 'text-yellow-400' }
  ]

  const exerciseTypes = [
    'Walking', 'Running', 'Cycling', 'Swimming', 'Yoga', 'Weightlifting',
    'Dance', 'Sports', 'Hiking', 'Stretching', 'Other'
  ]

  const commonMeals = [
    'Oatmeal', 'Toast', 'Eggs', 'Fruit', 'Salad', 'Sandwich', 'Rice', 'Pasta',
    'Chicken', 'Fish', 'Vegetables', 'Nuts', 'Yogurt', 'Smoothie'
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    addDailyCheckIn(formData)
    navigate('/', { 
      state: { 
        message: 'Daily check-in completed! Your AI insights are ready.',
        showInsights: true 
      }
    })
  }

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const addMeal = (meal) => {
    setFormData(prev => ({
      ...prev,
      meals: [...prev.meals, meal]
    }))
  }

  const removeMeal = (index) => {
    setFormData(prev => ({
      ...prev,
      meals: prev.meals.filter((_, i) => i !== index)
    }))
  }

  const renderStep = () => {
    const step = steps[currentStep]
    
    switch (step.id) {
      case 'mood':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                How are you feeling today?
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Select the option that best describes your overall mood
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3">
              {moodOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => updateFormData('mood', option.value)}
                  className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-200 touch-manipulation ${
                    formData.mood === option.value
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 scale-105'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:scale-105 active:scale-95'
                  }`}
                >
                  <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">{option.emoji}</div>
                  <div className={`text-xs sm:text-sm font-medium ${option.color} leading-tight`}>
                    {option.label}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {option.value}/10
                  </div>
                </button>
              ))}
            </div>
          </div>
        )
      
      case 'energy':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                What&apos;s your energy level?
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Rate your current energy from 1 (exhausted) to 10 (energized)
              </p>
            </div>
            
            <div className="max-w-md mx-auto">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Exhausted</span>
                <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Energized</span>
              </div>

              <input
                type="range"
                min="1"
                max="10"
                value={formData.energy}
                onChange={(e) => updateFormData('energy', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider touch-manipulation"
              />

              <div className="text-center mt-4 sm:mt-6">
                <div className="text-3xl sm:text-4xl font-bold text-primary-600 dark:text-primary-400">
                  {formData.energy}/10
                </div>
                <div className="flex items-center justify-center mt-2 gap-1">
                  {[...Array(formData.energy)].map((_, i) => (
                    <Battery key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'sleep':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                How did you sleep?
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Tell us about your sleep duration and quality
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-3 sm:space-y-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Hours of Sleep
                </label>
                <input
                  type="number"
                  min="0"
                  max="24"
                  step="0.5"
                  value={formData.sleepHours}
                  onChange={(e) => updateFormData('sleepHours', parseFloat(e.target.value))}
                  className="input-field text-center text-xl sm:text-2xl font-bold touch-manipulation"
                />
              </div>

              <div className="space-y-3 sm:space-y-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Sleep Quality (1-10)
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData.sleepQuality}
                  onChange={(e) => updateFormData('sleepQuality', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer touch-manipulation"
                />
                <div className="text-center">
                  <span className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {formData.sleepQuality}/10
                  </span>
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'hydration':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Water Intake
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                How many glasses of water have you had today?
              </p>
            </div>
            
            <div className="max-w-sm mx-auto">
              <div className="flex items-center justify-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
                <button
                  onClick={() => updateFormData('waterIntake', Math.max(0, formData.waterIntake - 1))}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xl sm:text-2xl font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-200 touch-manipulation hover:scale-110 active:scale-95"
                >
                  -
                </button>

                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-cyan-600 dark:text-cyan-400">
                    {formData.waterIntake}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">glasses</div>
                </div>

                <button
                  onClick={() => updateFormData('waterIntake', formData.waterIntake + 1)}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-xl sm:text-2xl font-bold text-primary-600 dark:text-primary-400 hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-all duration-200 touch-manipulation hover:scale-110 active:scale-95"
                >
                  +
                </button>
              </div>

              <div className="flex justify-center space-x-1 sm:space-x-2">
                {[...Array(8)].map((_, i) => (
                  <Droplets
                    key={i}
                    className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors duration-200 ${
                      i < formData.waterIntake
                        ? 'text-cyan-500 fill-current'
                        : 'text-gray-300 dark:text-gray-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        )
      
      case 'exercise':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Physical Activity
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                What physical activities did you do today?
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-3 sm:space-y-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Exercise Duration (minutes)
                </label>
                <input
                  type="number"
                  min="0"
                  max="480"
                  value={formData.exerciseMinutes}
                  onChange={(e) => updateFormData('exerciseMinutes', parseInt(e.target.value) || 0)}
                  className="input-field text-center text-lg sm:text-xl font-semibold touch-manipulation"
                />
              </div>

              <div className="space-y-3 sm:space-y-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Type of Exercise
                </label>
                <select
                  value={formData.exerciseType}
                  onChange={(e) => updateFormData('exerciseType', e.target.value)}
                  className="input-field touch-manipulation"
                >
                  <option value="">Select exercise type</option>
                  {exerciseTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )
      
      case 'nutrition':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Meals & Nutrition
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                What did you eat today? Add your meals and snacks
              </p>
            </div>
            
            <div className="space-y-4">
                          <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Quick Add Meals
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {commonMeals.map(meal => (
                  <button
                    key={meal}
                    onClick={() => addMeal(meal)}
                    className="p-2 text-xs sm:text-sm bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-all duration-200 touch-manipulation hover:scale-105 active:scale-95 truncate"
                  >
                    {meal}
                  </button>
                ))}
              </div>
            </div>

            {formData.meals.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Your Meals Today
                </label>
                <div className="space-y-2">
                  {formData.meals.map((meal, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 p-3 rounded-lg gap-3">
                      <span className="text-gray-900 dark:text-white text-sm sm:text-base truncate">{meal}</span>
                      <button
                        onClick={() => removeMeal(index)}
                        className="text-red-500 hover:text-red-700 transition-all duration-200 touch-manipulation hover:scale-110 active:scale-95 text-sm px-2 py-1 rounded"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            </div>
          </div>
        )
      
      case 'summary':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Almost Done!
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Add any additional notes about your day
              </p>
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Additional Notes (Optional)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => updateFormData('notes', e.target.value)}
                  rows={3}
                  className="input-field resize-none text-sm sm:text-base touch-manipulation"
                  placeholder="How are you feeling? Any symptoms? Goals for tomorrow?"
                />
              </div>

              <div className="card p-3 sm:p-4 bg-gray-50 dark:bg-gray-800">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm sm:text-base">Summary</h3>
                <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Mood:</span>
                    <span className="font-medium">{formData.mood}/10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Energy:</span>
                    <span className="font-medium">{formData.energy}/10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Sleep:</span>
                    <span className="font-medium">{formData.sleepHours}h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Water:</span>
                    <span className="font-medium">{formData.waterIntake} glasses</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Exercise:</span>
                    <span className="font-medium">{formData.exerciseMinutes} min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Meals:</span>
                    <span className="font-medium">{formData.meals.length} logged</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in px-1">
      {/* Progress Bar */}
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 mb-3 sm:mb-4">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            Daily Health Check-In
          </h1>
          <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 self-start sm:self-auto">
            Step {currentStep + 1} of {steps.length}
          </span>
        </div>

        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2">
          <div
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-1.5 sm:h-2 rounded-full transition-all duration-500"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="card p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8">
        {renderStep()}
      </div>

      {/* Navigation */}
      <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-4">
        <button
          onClick={handlePrevious}
          disabled={currentStep === 0}
          className={`px-4 sm:px-6 py-3 sm:py-2 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base touch-manipulation ${
            currentStep === 0
              ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
              : 'btn-secondary hover:scale-105 active:scale-95'
          }`}
        >
          Previous
        </button>

        <div className="flex justify-end">
          {currentStep === steps.length - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="btn-primary flex items-center justify-center space-x-2 px-6 sm:px-8 py-3 sm:py-2 text-sm sm:text-base touch-manipulation min-w-[140px] sm:min-w-[160px]"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>Complete Check-In</span>
                </>
              )}
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="btn-primary flex items-center justify-center space-x-2 px-6 sm:px-8 py-3 sm:py-2 text-sm sm:text-base touch-manipulation hover:scale-105 active:scale-95"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default DailyCheckIn
