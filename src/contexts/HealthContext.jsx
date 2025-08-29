import { createContext, useContext, useReducer, useEffect } from 'react'

const HealthContext = createContext()

export const useHealth = () => {
  const context = useContext(HealthContext)
  if (!context) {
    throw new Error('useHealth must be used within a HealthProvider')
  }
  return context
}

const initialState = {
  dailyCheckins: [],
  healthGoals: {
    waterIntake: 8, // glasses per day
    sleepHours: 8,
    exerciseMinutes: 30,
    steps: 10000,
    targetWeight: null,
    weeklyWeightLossGoal: 0.5, // kg per week
  },
  userProfile: {
    name: '',
    age: null,
    height: null,
    weight: null,
    activityLevel: 'moderate',
    healthGoalsType: 'general', // general, weight-loss, muscle-gain, mental-health
    gender: '',
    targetWeight: null,
  },
  symptoms: [],
  nutritionLog: [],
  exerciseLog: [],
  wellnessActivities: [],
  chatHistory: [],
  weightHistory: [],
  medications: [],
  bloodPressure: [],
  emergencyContacts: [],
  individualGoals: [],
  habits: [],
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

    case 'ADD_WEIGHT_ENTRY':
      return {
        ...state,
        weightHistory: [action.payload, ...state.weightHistory].sort((a, b) => new Date(a.date) - new Date(b.date))
      }

    case 'ADD_MEDICATION':
      return {
        ...state,
        medications: [...state.medications, action.payload]
      }

    case 'UPDATE_MEDICATION':
      return {
        ...state,
        medications: state.medications.map(med =>
          med.id === action.payload.id ? action.payload : med
        )
      }

    case 'DELETE_MEDICATION':
      return {
        ...state,
        medications: state.medications.filter(med => med.id !== action.payload)
      }

    case 'ADD_BLOOD_PRESSURE':
      return {
        ...state,
        bloodPressure: [action.payload, ...state.bloodPressure].sort((a, b) => new Date(a.date) - new Date(b.date))
      }

    case 'ADD_EMERGENCY_CONTACT':
      return {
        ...state,
        emergencyContacts: [...state.emergencyContacts, action.payload]
      }

    case 'UPDATE_EMERGENCY_CONTACT':
      return {
        ...state,
        emergencyContacts: state.emergencyContacts.map(contact =>
          contact.id === action.payload.id ? action.payload : contact
        )
      }

    case 'DELETE_EMERGENCY_CONTACT':
      return {
        ...state,
        emergencyContacts: state.emergencyContacts.filter(contact => contact.id !== action.payload)
      }

    case 'ADD_HEALTH_GOAL':
      return {
        ...state,
        individualGoals: [...state.individualGoals, action.payload]
      }

    case 'UPDATE_HEALTH_GOAL':
      return {
        ...state,
        individualGoals: state.individualGoals.map(goal =>
          goal.id === action.payload.id ? action.payload : goal
        )
      }

    case 'ADD_HABIT':
      return {
        ...state,
        habits: [...state.habits, action.payload]
      }

    case 'UPDATE_HABIT':
      return {
        ...state,
        habits: state.habits.map(habit =>
          habit.id === action.payload.id ? action.payload : habit
        )
      }

    case 'DELETE_HABIT':
      return {
        ...state,
        habits: state.habits.filter(habit => habit.id !== action.payload)
      }

    case 'TOGGLE_HABIT_COMPLETION':
      return {
        ...state,
        habits: state.habits.map(habit => {
          if (habit.id === action.payload.habitId) {
            const today = action.payload.date || new Date().toISOString().split('T')[0]
            const completions = habit.completions || []
            const isCompleted = completions.includes(today)

            return {
              ...habit,
              completions: isCompleted
                ? completions.filter(date => date !== today)
                : [...completions, today]
            }
          }
          return habit
        })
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

  // Weight Tracking Functions
  const addWeightEntry = (weight, date = new Date().toISOString().split('T')[0]) => {
    dispatch({
      type: 'ADD_WEIGHT_ENTRY',
      payload: {
        id: Date.now(),
        weight: parseFloat(weight),
        date,
        timestamp: new Date().toISOString()
      }
    })
  }

  const calculateBMI = (weight, height) => {
    if (!weight || !height) return null
    const heightInMeters = height / 100
    return (weight / (heightInMeters * heightInMeters)).toFixed(1)
  }

  const getBMIStatus = (bmi) => {
    if (!bmi) return { status: 'Unknown', color: 'text-gray-500', bgColor: 'bg-gray-100' }
    const bmiNum = parseFloat(bmi)

    if (bmiNum < 18.5) return { status: 'Underweight', color: 'text-blue-600', bgColor: 'bg-blue-100' }
    if (bmiNum < 25) return { status: 'Normal', color: 'text-green-600', bgColor: 'bg-green-100' }
    if (bmiNum < 30) return { status: 'Overweight', color: 'text-yellow-600', bgColor: 'bg-yellow-100' }
    return { status: 'Obese', color: 'text-red-600', bgColor: 'bg-red-100' }
  }

  // Medication Functions
  const addMedication = (medication) => {
    dispatch({
      type: 'ADD_MEDICATION',
      payload: {
        ...medication,
        id: Date.now(),
        createdAt: new Date().toISOString()
      }
    })
  }

  const updateMedication = (medication) => {
    dispatch({
      type: 'UPDATE_MEDICATION',
      payload: medication
    })
  }

  const deleteMedication = (id) => {
    dispatch({
      type: 'DELETE_MEDICATION',
      payload: id
    })
  }

  // Blood Pressure Functions
  const addBloodPressure = (systolic, diastolic, pulse, date = new Date().toISOString().split('T')[0]) => {
    dispatch({
      type: 'ADD_BLOOD_PRESSURE',
      payload: {
        id: Date.now(),
        systolic: parseInt(systolic),
        diastolic: parseInt(diastolic),
        pulse: parseInt(pulse),
        date,
        timestamp: new Date().toISOString()
      }
    })
  }

  const getBloodPressureStatus = (systolic, diastolic) => {
    if (systolic < 90 || diastolic < 60) return { status: 'Low', color: 'text-blue-600', bgColor: 'bg-blue-100' }
    if (systolic < 120 && diastolic < 80) return { status: 'Normal', color: 'text-green-600', bgColor: 'bg-green-100' }
    if (systolic < 130 && diastolic < 80) return { status: 'Elevated', color: 'text-yellow-600', bgColor: 'bg-yellow-100' }
    if (systolic < 140 || diastolic < 90) return { status: 'High Stage 1', color: 'text-orange-600', bgColor: 'bg-orange-100' }
    return { status: 'High Stage 2', color: 'text-red-600', bgColor: 'bg-red-100' }
  }

  // Emergency Contacts Functions
  const addEmergencyContact = (contact) => {
    dispatch({
      type: 'ADD_EMERGENCY_CONTACT',
      payload: {
        ...contact,
        id: Date.now(),
        createdAt: new Date().toISOString()
      }
    })
  }

  const updateEmergencyContact = (contact) => {
    dispatch({
      type: 'UPDATE_EMERGENCY_CONTACT',
      payload: contact
    })
  }

  const deleteEmergencyContact = (id) => {
    dispatch({
      type: 'DELETE_EMERGENCY_CONTACT',
      payload: id
    })
  }

  // Health Goals Functions
  const addHealthGoal = (goal) => {
    dispatch({
      type: 'ADD_HEALTH_GOAL',
      payload: {
        ...goal,
        id: Date.now(),
        createdAt: new Date().toISOString(),
        completed: false
      }
    })
  }

  const updateHealthGoal = (goal) => {
    dispatch({
      type: 'UPDATE_HEALTH_GOAL',
      payload: goal
    })
  }

  // Habit Functions
  const addHabit = (habit) => {
    dispatch({
      type: 'ADD_HABIT',
      payload: {
        ...habit,
        id: Date.now(),
        createdAt: new Date().toISOString(),
        completions: []
      }
    })
  }

  const updateHabit = (habit) => {
    dispatch({
      type: 'UPDATE_HABIT',
      payload: habit
    })
  }

  const deleteHabit = (id) => {
    dispatch({
      type: 'DELETE_HABIT',
      payload: id
    })
  }

  const toggleHabitCompletion = (habitId, date) => {
    dispatch({
      type: 'TOGGLE_HABIT_COMPLETION',
      payload: { habitId, date }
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
    calculateHealthScore,
    // Weight tracking
    addWeightEntry,
    calculateBMI,
    getBMIStatus,
    // Medications
    addMedication,
    updateMedication,
    deleteMedication,
    // Blood pressure
    addBloodPressure,
    getBloodPressureStatus,
    // Emergency contacts
    addEmergencyContact,
    updateEmergencyContact,
    deleteEmergencyContact,
    // Health goals
    addHealthGoal,
    updateHealthGoal,
    // Habits
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitCompletion
  }

  return (
    <HealthContext.Provider value={value}>
      {children}
    </HealthContext.Provider>
  )
}
