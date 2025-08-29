import { useState, useRef, useEffect } from 'react'
import { useHealth } from '../contexts/HealthContext'
import { Send, Bot, User, Loader } from 'lucide-react'

const ChatCompanion = () => {
  const { addChatMessage, chatHistory } = useHealth()
  const [message, setMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chatHistory])

  const handleSendMessage = async () => {
    if (!message.trim()) return

    const userMessage = {
      type: 'user',
      content: message,
      timestamp: new Date().toISOString()
    }

    addChatMessage(userMessage)
    setMessage('')
    setIsTyping(true)

    // Simulate AI response
    await new Promise(resolve => setTimeout(resolve, 1500))

    const aiResponse = generateAIResponse(message)
    const botMessage = {
      type: 'bot',
      content: aiResponse,
      timestamp: new Date().toISOString()
    }

    addChatMessage(botMessage)
    setIsTyping(false)
  }

  const generateAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! I'm your AI health companion. I'm here to support your wellness journey. How are you feeling today? 😊"
    }
    
    if (lowerMessage.includes('stress') || lowerMessage.includes('anxiety')) {
      return "I understand that stress and anxiety can be challenging. Here are some immediate techniques that might help:\n\n• Try the 4-7-8 breathing technique\n• Take a short walk outdoors\n• Practice mindfulness meditation\n• Consider talking to someone you trust\n\nWould you like me to guide you through any of these exercises?"
    }
    
    if (lowerMessage.includes('sleep') || lowerMessage.includes('tired')) {
      return "Sleep is crucial for your overall health! Here are some tips for better sleep:\n\n• Maintain a consistent sleep schedule\n• Create a relaxing bedtime routine\n• Limit screen time before bed\n• Keep your bedroom cool and dark\n• Avoid caffeine late in the day\n\nHow many hours of sleep did you get last night?"
    }
    
    if (lowerMessage.includes('exercise') || lowerMessage.includes('workout')) {
      return "Exercise is fantastic for both physical and mental health! 🏃‍♀️\n\nEven 10-15 minutes of movement can make a difference:\n• Take a brisk walk\n• Do some stretching\n• Try bodyweight exercises\n• Dance to your favorite music\n\nWhat type of physical activity do you enjoy most?"
    }
    
    if (lowerMessage.includes('eat') || lowerMessage.includes('nutrition') || lowerMessage.includes('diet')) {
      return "Nutrition plays a vital role in how you feel! 🥗\n\nHere are some healthy eating tips:\n• Eat plenty of fruits and vegetables\n• Stay hydrated throughout the day\n• Include protein in your meals\n• Choose whole grains over processed foods\n• Listen to your hunger cues\n\nWhat's your biggest nutrition challenge right now?"
    }
    
    if (lowerMessage.includes('water') || lowerMessage.includes('hydrat')) {
      return "Staying hydrated is so important! 💧\n\nAim for 8 glasses of water daily. Here are some tips:\n• Start your day with a glass of water\n• Set reminders to drink water\n• Add lemon or cucumber for flavor\n• Monitor your urine color (light yellow is ideal)\n\nHow many glasses of water have you had today?"
    }
    
    if (lowerMessage.includes('pain') || lowerMessage.includes('hurt')) {
      return "I'm sorry to hear you're experiencing pain. While I can't provide medical diagnosis, here are some general suggestions:\n\n• Apply ice or heat as appropriate\n• Try gentle stretching\n• Consider over-the-counter pain relief\n• Rest and avoid aggravating activities\n\n⚠️ If pain is severe, persistent, or accompanied by other concerning symptoms, please consult a healthcare professional."
    }
    
    if (lowerMessage.includes('mental health') || lowerMessage.includes('depression') || lowerMessage.includes('sad')) {
      return "Thank you for sharing how you're feeling. Mental health is just as important as physical health. 💙\n\nSome strategies that might help:\n• Practice self-compassion\n• Connect with supportive friends or family\n• Engage in activities you enjoy\n• Consider journaling\n• Maintain a routine\n\nIf you're experiencing persistent sadness or thoughts of self-harm, please reach out to a mental health professional or crisis helpline immediately."
    }
    
    // Default response
    return "I'm here to support your health and wellness journey! I can help with questions about:\n\n• Nutrition and healthy eating\n• Exercise and fitness\n• Sleep and rest\n• Stress management\n• General wellness tips\n\nWhat specific area would you like to focus on today? Remember, I'm here to provide general guidance, but always consult healthcare professionals for medical concerns. 🌟"
  }

  const quickPrompts = [
    "How can I improve my sleep?",
    "I'm feeling stressed today",
    "Give me a quick workout idea",
    "Healthy meal suggestions?",
    "How much water should I drink?"
  ]

  const handleQuickPrompt = (prompt) => {
    setMessage(prompt)
  }

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-200px)] flex flex-col animate-fade-in px-1">
      <div className="text-center mb-4 sm:mb-6">
        <div className="inline-flex p-3 bg-primary-100 dark:bg-primary-900/20 rounded-full mb-3 sm:mb-4">
          <Bot className="w-6 h-6 sm:w-8 sm:h-8 text-primary-600 dark:text-primary-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Your AI Health Companion
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-2">
          Ask me anything about health, wellness, and lifestyle. I&apos;m here to help! 💬
        </p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 card p-4 sm:p-6 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-3 sm:space-y-4 mb-4">
          {chatHistory.length === 0 && (
            <div className="text-center py-6 sm:py-8">
              <Bot className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-3 sm:mb-4" />
              <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-4 sm:mb-6 px-2">
                Start a conversation! Ask me about your health and wellness.
              </p>

              {/* Quick Prompts */}
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Try these quick prompts:
                </p>
                <div className="flex flex-wrap gap-2 justify-center px-2">
                  {quickPrompts.map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickPrompt(prompt)}
                      className="px-3 py-2 text-xs sm:text-sm bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-all duration-200 touch-manipulation hover:scale-105 active:scale-95"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {chatHistory.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[80%] flex items-start space-x-2 sm:space-x-3 ${
                  msg.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <div
                  className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                    msg.type === 'user'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {msg.type === 'user' ? (
                    <User className="w-3 h-3 sm:w-4 sm:h-4" />
                  ) : (
                    <Bot className="w-3 h-3 sm:w-4 sm:h-4" />
                  )}
                </div>
                <div
                  className={`px-3 sm:px-4 py-2 sm:py-3 rounded-2xl ${
                    msg.type === 'user'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                  }`}
                >
                  <div className="whitespace-pre-wrap text-sm sm:text-base leading-relaxed">{msg.content}</div>
                  <div
                    className={`text-xs mt-2 ${
                      msg.type === 'user'
                        ? 'text-primary-100'
                        : 'text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-2 sm:space-x-3">
                <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <Bot className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-300" />
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 px-3 sm:px-4 py-2 sm:py-3 rounded-2xl">
                  <div className="flex items-center space-x-1">
                    <Loader className="w-3 h-3 sm:w-4 sm:h-4 animate-spin text-gray-500" />
                    <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">AI is thinking...</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="flex items-center space-x-2 sm:space-x-3 pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask me about your health and wellness..."
            className="flex-1 input-field text-sm sm:text-base touch-manipulation py-3 sm:py-2"
            disabled={isTyping}
          />
          <button
            onClick={handleSendMessage}
            disabled={!message.trim() || isTyping}
            className="btn-primary p-3 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation hover:scale-110 active:scale-95"
          >
            <Send className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatCompanion
