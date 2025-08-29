import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'
import {
  Home,
  CheckCircle,
  Stethoscope,
  Apple,
  Heart,
  MessageCircle,
  Sun,
  Moon,
  Menu,
  X,
  BarChart3,
  Activity,
  BookOpen,
  Target,
  ChevronDown,
  MoreHorizontal
} from 'lucide-react'
import { useState } from 'react'

const Layout = ({ children }) => {
  const { isDarkMode, toggleTheme } = useTheme()
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const mainNavigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Habit Tracker', href: '/habits', icon: Target },
    { name: 'Daily Check-In', href: '/check-in', icon: CheckCircle },
  ]

  const dropdownNavigation = [
    { name: 'Weight Tracker', href: '/weight', icon: Activity },
    { name: 'Medications', href: '/medications', icon: Heart },
    { name: 'Blood Pressure', href: '/blood-pressure', icon: Activity },
    { name: 'Symptom Checker', href: '/symptoms', icon: Stethoscope },
    { name: 'Nutrition & Fitness', href: '/nutrition-fitness', icon: Apple },
    { name: 'Wellness Tools', href: '/wellness', icon: Heart },
    { name: 'Emergency Info', href: '/emergency', icon: Heart },
    { name: 'Learn', href: '/learn', icon: BookOpen },
    { name: 'Chat Companion', href: '/chat', icon: MessageCircle },
  ]

  const navigation = [...mainNavigation, ...dropdownNavigation]

  const isActive = (href) => location.pathname === href

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-2 xs:px-3 sm:px-4 md:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="flex justify-between items-center h-12 xs:h-14 sm:h-16 md:h-18 lg:h-20">
            {/* Logo */}
            <div className="flex items-center min-w-0 flex-shrink-0">
              <div className="flex-shrink-0 flex items-center">
                <div className="w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                  <Heart className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 md:w-5 md:h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <span className="ml-1.5 xs:ml-2 sm:ml-3 md:ml-4 lg:ml-5 text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white truncate">
                  Vitalize
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {mainNavigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                      isActive(item.href)
                        ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 scale-105'
                        : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-105'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    <span className="hidden xl:inline">{item.name}</span>
                    <span className="xl:hidden">{item.name.split(' ')[0]}</span>
                  </Link>
                )
              })}

              {/* Dropdown Menu */}
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    dropdownNavigation.some(item => isActive(item.href))
                      ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 scale-105'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-105'
                  }`}
                >
                  <MoreHorizontal className="w-4 h-4 mr-2" />
                  <span className="hidden xl:inline">More</span>
                  <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu Items */}
                {isDropdownOpen && (
                  <>
                    {/* Backdrop */}
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setIsDropdownOpen(false)}
                    ></div>

                    {/* Dropdown Menu */}
                    <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
                      <div className="py-2">
                        {dropdownNavigation.map((item) => {
                          const Icon = item.icon
                          return (
                            <Link
                              key={item.name}
                              to={item.href}
                              onClick={() => setIsDropdownOpen(false)}
                              className={`flex items-center px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                                isActive(item.href)
                                  ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20'
                                  : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                              }`}
                            >
                              <Icon className="w-4 h-4 mr-3 flex-shrink-0" />
                              <span className="truncate">{item.name}</span>
                            </Link>
                          )
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </nav>

            {/* Right side */}
            <div className="flex items-center space-x-1 sm:space-x-2 lg:space-x-3 xl:space-x-4 flex-shrink-0">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-1.5 xs:p-2 sm:p-2 lg:p-2 xl:p-3 2xl:p-4 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110 active:scale-95 touch-manipulation"
                aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDarkMode ? (
                  <Sun className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7" />
                ) : (
                  <Moon className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7" />
                )}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-1.5 xs:p-2 sm:p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110 active:scale-95 touch-manipulation"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
                ) : (
                  <Menu className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <div className="px-2 xs:px-3 sm:px-4 py-2 xs:py-3 sm:py-4 space-y-1 xs:space-y-2 max-h-96 overflow-y-auto">
              {/* Primary Navigation */}
              <div className="space-y-1 xs:space-y-2">
                <div className="px-2 xs:px-3 py-1 xs:py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                  Main Features
                </div>
                {navigation.slice(0, 4).map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center px-2 xs:px-3 sm:px-4 py-2 xs:py-3 sm:py-4 rounded-lg text-sm xs:text-base sm:text-lg font-medium transition-all duration-200 touch-manipulation ${
                        isActive(item.href)
                          ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 border-l-4 border-primary-500'
                          : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 active:bg-gray-100 dark:active:bg-gray-600'
                      }`}
                    >
                      <Icon className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 mr-2 xs:mr-3 sm:mr-4 flex-shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </Link>
                  )
                })}
              </div>

              {/* Secondary Navigation */}
              <div className="space-y-1 xs:space-y-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                <div className="px-2 xs:px-3 py-1 xs:py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                  Health Tools
                </div>
                {navigation.slice(4, 8).map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center px-2 xs:px-3 sm:px-4 py-2 xs:py-3 sm:py-4 rounded-lg text-sm xs:text-base sm:text-lg font-medium transition-all duration-200 touch-manipulation ${
                        isActive(item.href)
                          ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 border-l-4 border-primary-500'
                          : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 active:bg-gray-100 dark:active:bg-gray-600'
                      }`}
                    >
                      <Icon className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 mr-2 xs:mr-3 sm:mr-4 flex-shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </Link>
                  )
                })}
              </div>

              {/* Tertiary Navigation */}
              <div className="space-y-1 xs:space-y-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                <div className="px-2 xs:px-3 py-1 xs:py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                  Additional Features
                </div>
                {navigation.slice(8).map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center px-2 xs:px-3 sm:px-4 py-2 xs:py-3 sm:py-4 rounded-lg text-sm xs:text-base sm:text-lg font-medium transition-all duration-200 touch-manipulation ${
                        isActive(item.href)
                          ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 border-l-4 border-primary-500'
                          : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 active:bg-gray-100 dark:active:bg-gray-600'
                      }`}
                    >
                      <Icon className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 mr-2 xs:mr-3 sm:mr-4 flex-shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 3xl:px-20 4xl:px-24 py-4 sm:py-6 lg:py-8">
        {children}
      </main>
    </div>
  )
}

export default Layout
