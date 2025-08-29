import { useState } from 'react'
import { useHealth } from '../contexts/HealthContext'
import {
  Stethoscope,
  AlertTriangle,
  Info,
  Brain,
  Loader
} from 'lucide-react'

const SymptomChecker = () => {
  const { addSymptomCheck } = useHealth()
  const [symptoms, setSymptoms] = useState('')
  const [severity, setSeverity] = useState(5)
  const [duration, setDuration] = useState('')
  const [additionalInfo, setAdditionalInfo] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState(null)

  const handleAnalyze = async () => {
    if (!symptoms.trim()) return

    setIsAnalyzing(true)
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Mock AI response
    const mockAnalysis = {
      possibleCauses: [
        { 
          condition: 'Common Cold',
          probability: 75,
          description: 'Viral infection affecting the upper respiratory system',
          recommendations: [
            'Get plenty of rest',
            'Stay hydrated',
            'Consider over-the-counter cold medications',
            'Monitor symptoms for worsening'
          ]
        },
        {
          condition: 'Seasonal Allergies',
          probability: 60,
          description: 'Allergic reaction to environmental allergens',
          recommendations: [
            'Avoid known allergens',
            'Consider antihistamines',
            'Use air purifiers',
            'Consult with allergist if symptoms persist'
          ]
        }
      ],
      urgencyLevel: severity >= 8 ? 'high' : severity >= 6 ? 'medium' : 'low',
      generalAdvice: 'Monitor your symptoms closely. If they worsen or persist beyond a week, consult with a healthcare professional.',
      redFlags: [
        'Difficulty breathing',
        'High fever (above 101°F)',
        'Severe chest pain',
        'Persistent vomiting'
      ]
    }

    setAnalysis(mockAnalysis)
    setIsAnalyzing(false)

    // Save to health context
    addSymptomCheck({
      symptoms,
      severity,
      duration,
      additionalInfo,
      analysis: mockAnalysis
    })
  }

  const getUrgencyColor = (level) => {
    switch (level) {
      case 'high': return 'text-red-600 bg-red-50 dark:bg-red-900/20'
      case 'medium': return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20'
      case 'low': return 'text-green-600 bg-green-50 dark:bg-green-900/20'
      default: return 'text-gray-600 bg-gray-50 dark:bg-gray-900/20'
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 animate-fade-in px-1">
      <div className="text-center">
        <div className="inline-flex p-3 bg-red-100 dark:bg-red-900/20 rounded-full mb-3 sm:mb-4">
          <Stethoscope className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 dark:text-red-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          AI Symptom Checker
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-2">
          Describe your symptoms in natural language and get AI-powered insights.
          This tool provides general guidance and is not a substitute for professional medical advice.
        </p>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-3 sm:p-4">
        <div className="flex items-start space-x-2 sm:space-x-3">
          <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
          <div className="text-xs sm:text-sm text-amber-800 dark:text-amber-200 leading-relaxed">
            <strong>Medical Disclaimer:</strong> This AI tool is for informational purposes only and should not replace professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare providers for medical concerns.
          </div>
        </div>
      </div>

      {/* Symptom Input Form */}
      <div className="card p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4 sm:mb-6">
          Describe Your Symptoms
        </h2>

        <div className="space-y-4 sm:space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              What symptoms are you experiencing?
            </label>
            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              rows={3}
              className="input-field resize-none text-sm sm:text-base touch-manipulation"
              placeholder="Describe your symptoms in detail. For example: 'I have a headache, runny nose, and feel tired. Started yesterday morning.'"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Severity Level (1-10)
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={severity}
                onChange={(e) => setSeverity(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer touch-manipulation"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>Mild</span>
                <span className="font-medium text-base sm:text-lg">{severity}/10</span>
                <span>Severe</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Duration
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="input-field touch-manipulation"
              >
                <option value="">Select duration</option>
                <option value="less-than-hour">Less than 1 hour</option>
                <option value="few-hours">A few hours</option>
                <option value="1-day">1 day</option>
                <option value="2-3-days">2-3 days</option>
                <option value="1-week">About a week</option>
                <option value="more-than-week">More than a week</option>
                <option value="chronic">Chronic (ongoing)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Additional Information (Optional)
            </label>
            <textarea
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)}
              rows={2}
              className="input-field resize-none text-sm sm:text-base touch-manipulation"
              placeholder="Any relevant medical history, medications, recent activities, or other context..."
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!symptoms.trim() || isAnalyzing}
            className="btn-primary w-full flex items-center justify-center space-x-2 py-3 touch-manipulation"
          >
            {isAnalyzing ? (
              <>
                <Loader className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                <span className="text-sm sm:text-base">Analyzing symptoms...</span>
              </>
            ) : (
              <>
                <Brain className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base">Analyze Symptoms</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Analysis Results */}
      {analysis && (
        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                AI Analysis Results
              </h2>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${getUrgencyColor(analysis.urgencyLevel)}`}>
                {analysis.urgencyLevel.charAt(0).toUpperCase() + analysis.urgencyLevel.slice(1)} Priority
              </div>
            </div>

            <div className="space-y-6">
              {/* Possible Causes */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Possible Causes
                </h3>
                <div className="space-y-4">
                  {analysis.possibleCauses.map((cause, index) => (
                    <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {cause.condition}
                        </h4>
                        <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                          {cause.probability}% match
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-3">
                        {cause.description}
                      </p>
                      <div>
                        <h5 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                          Recommendations:
                        </h5>
                        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                          {cause.recommendations.map((rec, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-primary-500 mr-2">•</span>
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* General Advice */}
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                      General Advice
                    </h4>
                    <p className="text-blue-800 dark:text-blue-200">
                      {analysis.generalAdvice}
                    </p>
                  </div>
                </div>
              </div>

              {/* Red Flags */}
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <h4 className="font-semibold text-red-900 dark:text-red-100 mb-2">
                  ⚠️ Seek Immediate Medical Attention If You Experience:
                </h4>
                <ul className="text-red-800 dark:text-red-200 space-y-1">
                  {analysis.redFlags.map((flag, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      {flag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SymptomChecker
