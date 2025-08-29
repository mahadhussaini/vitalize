import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { HealthProvider } from './contexts/HealthContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import HabitTracker from './pages/HabitTracker'
import DailyCheckIn from './pages/DailyCheckIn'
import WeightTracker from './pages/WeightTracker'
import Medications from './pages/Medications'
import BloodPressure from './pages/BloodPressure'
import SymptomChecker from './pages/SymptomChecker'
import NutritionFitness from './pages/NutritionFitness'
import WellnessTools from './pages/WellnessTools'
import EmergencyInfo from './pages/EmergencyInfo'
import Learn from './pages/Learn'
import ChatCompanion from './pages/ChatCompanion'

function App() {
  return (
    <ThemeProvider>
      <HealthProvider>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/habits" element={<HabitTracker />} />
              <Route path="/check-in" element={<DailyCheckIn />} />
              <Route path="/weight" element={<WeightTracker />} />
              <Route path="/medications" element={<Medications />} />
              <Route path="/blood-pressure" element={<BloodPressure />} />
              <Route path="/symptoms" element={<SymptomChecker />} />
              <Route path="/nutrition-fitness" element={<NutritionFitness />} />
              <Route path="/wellness" element={<WellnessTools />} />
              <Route path="/emergency" element={<EmergencyInfo />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/chat" element={<ChatCompanion />} />
            </Routes>
          </Layout>
        </Router>
      </HealthProvider>
    </ThemeProvider>
  )
}

export default App
