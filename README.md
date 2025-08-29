# Vitalize - Your AI Health Companion

A comprehensive web application that serves as your personal health and wellness assistant, powered by AI and built with React, Vite, and Tailwind CSS.

## ✨ Features

### 🎯 Comprehensive Health Tracking
- **Daily Health Check-In**: Log mood, energy levels, sleep quality, and hydration
- **Weight Tracker**: BMI calculator with progress monitoring and goal setting
- **Blood Pressure Monitor**: Professional cardiovascular health tracking
- **Medication Management**: Smart reminder system with dosage tracking
- **Emergency Information**: Critical medical info and emergency contacts

### 📊 Advanced Analytics & Insights
- **Health Analytics Dashboard**: Comprehensive insights with trend analysis
- **AI-Powered Recommendations**: Personalized health insights based on your data
- **Progress Visualization**: Interactive charts and health score tracking
- **Consistency Monitoring**: Daily check-in rates and habit formation tracking

### 🎯 Habit Formation System
- **Habit Tracker**: Create and track healthy habits with streak counters
- **Visual Progress**: Weekly calendar view with completion tracking
- **Streak Rewards**: Achievement badges and motivational elements
- **Habit Categories**: Organized by health, fitness, nutrition, and wellness

### 🔍 AI-Powered Tools
- **Symptom Checker**: AI-generated insights about possible causes
- **Chat Companion**: Supportive AI conversations and health guidance
- **Nutrition & Fitness**: AI-recommended meal plans and workout routines
- **Wellness Tools**: Guided meditation and breathing exercises

### 📚 Educational Content Hub
- **Health Learning Center**: Expert-written articles on key health topics
- **Searchable Knowledge Base**: Find information by category or search
- **Evidence-Based Content**: Professional insights on habit formation, nutrition, sleep, and mental health
- **Interactive Articles**: Full-screen reading experience with detailed content

## 🎨 Design Features

- **Modern UI**: Clean, minimal design with Tailwind CSS
- **Dark Mode**: Full dark theme support with smooth transitions
- **Mobile-First**: Responsive design optimized for all devices
- **Accessibility**: WCAG-compliant with proper contrast and focus states
- **Smooth Animations**: Engaging user experience with tasteful transitions

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vitalize
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🚀 Deployment

### Vercel (Recommended)

#### Quick Deploy (Recommended):
```bash
# For Windows PowerShell
.\deploy.ps1

# For Linux/macOS or Git Bash on Windows
./deploy.sh
```

#### Manual Deployment:

1. **Deploy with Vercel CLI**:
   ```bash
   npm i -g vercel
   npm run build
   vercel --prod
   ```

2. **Or deploy via Vercel Dashboard**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Connect your Git repository or upload the project files
   - Vercel will automatically detect the configuration and deploy

#### Environment Variables:
- **No environment variables required** for basic functionality
- All data is stored locally in the browser for privacy
- Optional: Add analytics tracking if desired

### Other Platforms

The app can also be deployed to:
- **Netlify**: Connect repository and deploy automatically
- **GitHub Pages**: Use `npm run build` and deploy the `dist` folder
- **Firebase Hosting**: Use Firebase CLI to deploy the `dist` folder

## 🌐 Live Demo

Once deployed, your Vitalize Health Companion will be accessible via a public URL provided by Vercel.

### Key Features Available Online:
- ✅ All health tracking modules
- ✅ Responsive design on all devices
- ✅ Dark mode toggle
- ✅ Data persistence via local storage
- ✅ Offline functionality

## 🛠 Technology Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Charts**: Recharts
- **Date Handling**: date-fns
- **State Management**: React Context + useReducer
- **Local Storage**: For data persistence

## 📱 App Structure

```
src/
├── components/          # Reusable UI components
│   └── Layout.jsx      # Main app layout with navigation
├── contexts/           # React Context providers
│   ├── ThemeContext.jsx    # Dark/light theme management
│   └── HealthContext.jsx   # Health data state management
├── pages/              # Main application pages
│   ├── Dashboard.jsx       # Overview and quick actions
│   ├── Analytics.jsx       # Health analytics and insights
│   ├── HabitTracker.jsx    # Habit formation and tracking
│   ├── DailyCheckIn.jsx    # Health check-in form
│   ├── WeightTracker.jsx   # Weight and BMI tracking
│   ├── Medications.jsx     # Medication management
│   ├── BloodPressure.jsx   # Blood pressure monitoring
│   ├── SymptomChecker.jsx  # AI symptom analysis
│   ├── NutritionFitness.jsx # Meal plans and workouts
│   ├── WellnessTools.jsx   # Mindfulness exercises
│   ├── EmergencyInfo.jsx   # Emergency contacts and info
│   ├── Learn.jsx          # Health education articles
│   └── ChatCompanion.jsx   # AI chat interface
├── App.jsx             # Main app component with routing
├── main.jsx           # React app entry point
└── index.css          # Global styles and Tailwind imports
```

## 🎯 Key Features Implementation

### Health Data Management
- Local storage persistence for offline functionality
- Comprehensive health tracking with 30-day history
- Automatic health score calculation based on daily metrics

### AI Responses
- Context-aware responses based on user input
- Health-focused conversation patterns
- Emergency guidance and medical disclaimers

### Theme System
- System preference detection
- Persistent theme selection
- Smooth color transitions throughout the app

### Responsive Design
- Mobile-first approach with Tailwind breakpoints
- Touch-friendly interface elements
- Optimized navigation for different screen sizes

## 🔒 Privacy & Security

- All data is stored locally in your browser
- No personal health information is transmitted to external servers
- AI responses are generated client-side for privacy protection

## 🚨 Medical Disclaimer

This application is for informational and educational purposes only. It should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare providers for medical concerns.

## 🏆 Advanced Features

### Health Analytics Engine
- **Trend Analysis**: 7-day, 30-day, and 90-day health trend analysis
- **Health Score Calculation**: Automated scoring based on multiple health metrics
- **AI Recommendations**: Context-aware health improvement suggestions
- **Progress Tracking**: Visual progress indicators and achievement badges

### Comprehensive Health Tracking
- **12 Health Modules**: Complete health monitoring across all major categories
- **Professional Medical Standards**: HIPAA-considerate data handling
- **Emergency Preparedness**: Critical medical information and emergency contacts
- **Educational Resources**: Expert-written health articles and guidance

### Habit Formation System
- **Streak Tracking**: Daily habit completion with streak counters
- **Visual Progress**: Weekly calendar view with completion indicators
- **Achievement System**: Badges and rewards for consistency
- **Habit Categories**: Organized by health, fitness, nutrition, and wellness

## 🤝 Contributing

This project is designed to be extensible. Future enhancements could include:

- Integration with wearable devices (Fitbit, Apple Watch, Oura Ring)
- Advanced machine learning for personalized health predictions
- Social features for accountability partners and health communities
- Integration with healthcare providers and electronic health records
- Advanced nutrition analysis with food recognition
- Sleep tracking integration with smart devices
- Mental health professional integration and therapy booking
- Medication interaction checking and pharmacy integration

## 📄 License

This project is created for educational and demonstration purposes.

---

**Built with ❤️ for better health and wellness**
