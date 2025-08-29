import { useReducer, useEffect } from 'react'
import { HealthContext } from '../contexts/HealthContext'

const initialState = {
  dailyCheckins: [],
  healthGoals: {
    waterIntake: 8, // glasses per day
    sleepHours: 8,
    exerciseMinutes: 30,
    steps: 10000,
  },
  userProfile: {
    name: '',
    age: null,
    height: null,
    weight: null,
    activityLevel: 'moderate',
    healthGoalsType: 'general', // general, weight-loss, muscle-gain, mental-health
  },
  symptoms: [],
  nutritionLog: [],
  exerciseLog: [],
  wellnessActivities: [],
  chatHistory: [],
}

const healthReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_DAILY_CHECKIN':
      return {
        ...state,
        dailyCheckins: [action.payload, ...state.dailyCheckins.slice(0, 29)] // Keep last 30 days
      }

    case 'UPDATE_HEALTH_GOALS':
      return {
        ...state,
        healthGoals: { ...state.healthGoals, ...action.payload }
      }

    case 'UPDATE_USER_PROFILE':
      return {
        ...state,
        userProfile: { ...state.userProfile, ...action.payload }
      }

    case 'ADD_SYMPTOM_CHECK':
      return {
        ...state,
        symptoms: [action.payload, ...state.symptoms.slice(0, 9)] // Keep last 10 symptom checks
      }

    case 'ADD_NUTRITION_LOG':
      return {
        ...state,
        nutritionLog: [action.payload, ...state.nutritionLog]
      }

    case 'ADD_EXERCISE_LOG':
      return {
        ...state,
        exerciseLog: [action.payload, ...state.exerciseLog]
      }

    case 'ADD_WELLNESS_ACTIVITY':
      return {
        ...state,
        wellnessActivities: [action.payload, ...state.wellnessActivities]
      }

    case 'ADD_CHAT_MESSAGE':
      return {
        ...state,
        chatHistory: [...state.chatHistory, action.payload]
      }

    case 'LOAD_DATA':
      return {
        ...state,
        ...action.payload
      }

    default:
      return state
  }
}

export const HealthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(healthReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('vitalize-health-data')
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData)
        dispatch({ type: 'LOAD_DATA', payload: parsedData })
      } catch (error) {
        console.error('Error loading health data:', error)
      }
    }
  }, [])

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('vitalize-health-data', JSON.stringify(state))
  }, [state])

  // Helper functions
  const addDailyCheckIn = (checkIn) => {
    dispatch({
      type: 'ADD_DAILY_CHECKIN',
      payload: {
        ...checkIn,
        id: Date.now(),
        date: new Date().toISOString().split('T')[0]
      }
    })
  }

  const updateHealthGoals = (goals) => {
    dispatch({ type: 'UPDATE_HEALTH_GOALS', payload: goals })
  }

  const updateUserProfile = (profile) => {
    dispatch({ type: 'UPDATE_USER_PROFILE', payload: profile })
  }

  const addSymptomCheck = (symptomData) => {
    dispatch({
      type: 'ADD_SYMPTOM_CHECK',
      payload: {
        ...symptomData,
        id: Date.now(),
        timestamp: new Date().toISOString()
      }
    })
  }

  const addNutritionLog = (nutrition) => {
    dispatch({
      type: 'ADD_NUTRITION_LOG',
      payload: {
        ...nutrition,
        id: Date.now(),
        timestamp: new Date().toISOString()
      }
    })
  }

  const addExerciseLog = (exercise) => {
    dispatch({
      type: 'ADD_EXERCISE_LOG',
      payload: {
        ...exercise,
        id: Date.now(),
        timestamp: new Date().toISOString()
      }
    })
  }

  const addWellnessActivity = (activity) => {
    dispatch({
      type: 'ADD_WELLNESS_ACTIVITY',
      payload: {
        ...activity,
        id: Date.now(),
        timestamp: new Date().toISOString()
      }
    })
  }

  const addChatMessage = (message) => {
    dispatch({
      type: 'ADD_CHAT_MESSAGE',
      payload: {
        ...message,
        id: Date.now(),
        timestamp: new Date().toISOString()
      }
    })
  }

  // Calculate health score (0-100)
  const calculateHealthScore = () => {
    const today = new Date().toISOString().split('T')[0]
    const todayCheckIn = state.dailyCheckins.find(checkin => checkin.date === today)

    if (!todayCheckIn) return 0

    const scores = []

    // Mood score (0-10 -> 0-100)
    if (todayCheckIn.mood) scores.push(todayCheckIn.mood * 10)

    // Energy score (0-10 -> 0-100)
    if (todayCheckIn.energy) scores.push(todayCheckIn.energy * 10)

    // Sleep score (based on sleep hours vs goal)
    if (todayCheckIn.sleepHours) {
      const sleepScore = Math.min(100, (todayCheckIn.sleepHours / state.healthGoals.sleepHours) * 100)
      scores.push(sleepScore)
    }

    // Water intake score
    if (todayCheckIn.waterIntake) {
      const waterScore = Math.min(100, (todayCheckIn.waterIntake / state.healthGoals.waterIntake) * 100)
      scores.push(waterScore)
    }

    // Exercise score
    if (todayCheckIn.exerciseMinutes) {
      const exerciseScore = Math.min(100, (todayCheckIn.exerciseMinutes / state.healthGoals.exerciseMinutes) * 100)
      scores.push(exerciseScore)
    }

    return scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0
  }

  const value = {
    ...state,
    addDailyCheckIn,
    updateHealthGoals,
    updateUserProfile,
    addSymptomCheck,
    addNutritionLog,
    addExerciseLog,
    addWellnessActivity,
    addChatMessage,
    calculateHealthScore
  }

  return (
    <HealthContext.Provider value={value}>
      {children}
    </HealthContext.Provider>
  )
}
