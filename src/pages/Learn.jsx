import { useState } from 'react'
import {
  BookOpen,
  Apple,
  Moon,
  Brain,
  Activity,
  Scale,
  Droplets,
  Zap,
  Search,
  Clock,
  User,
  Star,
  ChevronRight,
  X
} from 'lucide-react'

const Learn = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedArticle, setSelectedArticle] = useState(null)

  const categories = [
    { id: 'all', label: 'All Topics', icon: BookOpen, color: 'text-gray-600' },
    { id: 'nutrition', label: 'Nutrition', icon: Apple, color: 'text-orange-600' },
    { id: 'fitness', label: 'Fitness', icon: Activity, color: 'text-green-600' },
    { id: 'sleep', label: 'Sleep', icon: Moon, color: 'text-blue-600' },
    { id: 'mental-health', label: 'Mental Health', icon: Brain, color: 'text-purple-600' },
    { id: 'weight-management', label: 'Weight Management', icon: Scale, color: 'text-pink-600' },
    { id: 'hydration', label: 'Hydration', icon: Droplets, color: 'text-cyan-600' },
    { id: 'energy', label: 'Energy & Vitality', icon: Zap, color: 'text-yellow-600' }
  ]

  const articles = [
    {
      id: 1,
      title: 'The Science of Habit Formation',
      category: 'mental-health',
      readTime: '5 min',
      difficulty: 'Beginner',
      rating: 4.8,
      author: 'Dr. Sarah Johnson',
      excerpt: 'Learn how your brain forms habits and discover proven strategies to build healthy routines that stick.',
      tags: ['Habits', 'Psychology', 'Lifestyle'],
      featured: true,
      content: `
        # The Science of Habit Formation

        Understanding how habits work in your brain is the first step to creating lasting positive change in your life.

        ## How Habits Form

        Habits are created through a neurological loop with three key components:
        - **Cue**: A trigger that initiates the behavior
        - **Routine**: The behavior itself
        - **Reward**: The benefit you gain from the behavior

        ## The 21-Day Myth

        While popular culture suggests habits take 21 days to form, scientific research shows it can take anywhere from 18 to 254 days depending on the complexity of the habit and individual factors.

        ## Key Strategies for Success

        1. **Start Small**: Begin with tiny habits that take less than 2 minutes
        2. **Stack Habits**: Attach new habits to existing routines
        3. **Track Progress**: Use habit tracking apps or journals
        4. **Be Patient**: Focus on consistency over perfection
        5. **Reward Yourself**: Celebrate small wins along the way

        ## Common Pitfalls to Avoid

        - Trying to change too many habits at once
        - Setting unrealistic goals
        - Skipping tracking and accountability
        - Giving up after setbacks

        Remember, building healthy habits is a journey, not a destination. Small, consistent actions over time create remarkable results.
      `
    },
    {
      id: 2,
      title: 'Understanding Your BMI and Body Composition',
      category: 'weight-management',
      readTime: '7 min',
      difficulty: 'Intermediate',
      rating: 4.6,
      author: 'Dr. Michael Chen',
      excerpt: 'Demystify BMI calculations and learn what they really mean for your health journey.',
      tags: ['BMI', 'Body Composition', 'Health Metrics'],
      featured: true,
      content: `
        # Understanding Your BMI and Body Composition

        Body Mass Index (BMI) is a widely used but often misunderstood health metric.

        ## What is BMI?

        BMI is calculated using your height and weight: BMI = weight (kg) / height² (m²)

        ## BMI Categories

        - **Underweight**: BMI < 18.5
        - **Normal weight**: BMI 18.5–24.9
        - **Overweight**: BMI 25–29.9
        - **Obese**: BMI ≥ 30

        ## Limitations of BMI

        While BMI is a useful screening tool, it doesn't tell the whole story:

        1. **Muscle vs. Fat**: Athletes may have high BMI due to muscle mass
        2. **Age Differences**: BMI standards may not apply equally to all age groups
        3. **Ethnic Variations**: BMI thresholds may vary by ethnicity
        4. **Body Composition**: BMI doesn't distinguish between fat and muscle

        ## Better Health Indicators

        Consider these alongside BMI:
        - **Waist circumference**
        - **Body fat percentage**
        - **Muscle mass**
        - **Fitness level**
        - **Blood markers**

        ## Focus on Health Behaviors

        Rather than obsessing over BMI numbers, focus on:
        - Eating nutrient-dense foods
        - Regular physical activity
        - Adequate sleep
        - Stress management
        - Regular health screenings

        Remember, sustainable health improvements come from positive lifestyle changes, not just numbers on a scale.
      `
    },
    {
      id: 3,
      title: 'Nutrition Fundamentals: Building a Balanced Plate',
      category: 'nutrition',
      readTime: '6 min',
      difficulty: 'Beginner',
      rating: 4.9,
      author: 'Nutritionist Emma Rodriguez',
      excerpt: 'Master the art of creating balanced meals that nourish your body and support your health goals.',
      tags: ['Balanced Diet', 'Meal Planning', 'Nutrition'],
      featured: false,
      content: `
        # Nutrition Fundamentals: Building a Balanced Plate

        Creating balanced meals is the foundation of good nutrition and sustainable health.

        ## The Plate Method

        Imagine your plate divided into these proportions:
        - **½ Plate**: Non-starchy vegetables
        - **¼ Plate**: Lean protein
        - **¼ Plate**: Whole grains or starchy vegetables

        ## Essential Food Groups

        ### Vegetables & Fruits
        - Aim for 5+ servings daily
        - Include a variety of colors
        - Both raw and cooked options

        ### Whole Grains
        - Brown rice, quinoa, oats, whole wheat
        - Provide sustained energy
        - Rich in fiber and nutrients

        ### Lean Proteins
        - Fish, poultry, beans, tofu
        - Essential for muscle repair and satiety
        - Include plant-based options regularly

        ### Healthy Fats
        - Avocados, nuts, seeds, olive oil
        - Support hormone production
        - Aid nutrient absorption

        ## Meal Timing

        - **Breakfast**: Jumpstart metabolism
        - **Lunch**: Sustained energy for afternoon
        - **Dinner**: Lighter, earlier evening meal
        - **Snacks**: Nutrient-dense options as needed

        ## Hydration

        - Drink water throughout the day
        - Herbal teas count toward fluid intake
        - Monitor urine color as a hydration indicator

        ## Practical Tips

        1. **Prep ahead**: Plan meals for the week
        2. **Portion control**: Use smaller plates
        3. **Mindful eating**: Eat without distractions
        4. **Stay flexible**: Adapt based on hunger and activity level

        Building balanced plates becomes second nature with practice and supports long-term health goals.
      `
    },
    {
      id: 4,
      title: 'Sleep Science: Optimizing Your Rest',
      category: 'sleep',
      readTime: '8 min',
      difficulty: 'Intermediate',
      rating: 4.7,
      author: 'Sleep Specialist Dr. James Wilson',
      excerpt: 'Discover evidence-based strategies to improve sleep quality and wake up feeling refreshed.',
      tags: ['Sleep Quality', 'Circadian Rhythm', 'Rest'],
      featured: false,
      content: `
        # Sleep Science: Optimizing Your Rest

        Quality sleep is essential for physical health, mental well-being, and daily performance.

        ## Sleep Stages

        Understanding sleep architecture helps optimize rest:

        ### NREM Sleep (75% of night)
        - **Stage 1**: Light sleep, easily awakened
        - **Stage 2**: Deeper relaxation, body temperature drops
        - **Stage 3**: Deep sleep, restorative processes

        ### REM Sleep (25% of night)
        - Rapid eye movement
        - Memory consolidation
        - Emotional processing

        ## Sleep Duration Guidelines

        | Age Group | Recommended Hours |
        |-----------|-------------------|
        | Adults (18-64) | 7-9 hours |
        | Adults (65+) | 7-8 hours |
        | Teenagers | 8-10 hours |
        | Children | 9-11 hours |

        ## Optimizing Sleep Environment

        ### Bedroom Setup
        - Cool temperature (65-68°F/18-20°C)
        - Dark and quiet space
        - Comfortable mattress and pillows
        - Minimal electronic devices

        ### Evening Routine
        - Dim lights 1-2 hours before bed
        - Relaxing activities (reading, meditation)
        - Avoid screens and bright lights
        - Light snack if hungry (avoid heavy meals)

        ## Lifestyle Factors

        ### Exercise
        - Regular physical activity improves sleep
        - Avoid intense exercise close to bedtime
        - Morning or afternoon workouts work best

        ### Diet & Substances
        - Limit caffeine after 2 PM
        - Avoid alcohol within 3 hours of bedtime
        - Heavy meals should be 2-3 hours before sleep

        ### Stress Management
        - Practice relaxation techniques
        - Maintain consistent sleep schedule
        - Address daytime stress and anxiety

        ## Sleep Disorders

        ### Common Issues
        - Insomnia: Difficulty falling/staying asleep
        - Sleep apnea: Breathing interruptions
        - Restless legs syndrome
        - Circadian rhythm disorders

        ### When to Seek Help
        - Persistent sleep difficulties
        - Excessive daytime sleepiness
        - Loud snoring or breathing pauses
        - Impact on daily functioning

        ## Technology & Sleep

        ### Blue Light
        - Screens emit blue light disrupting melatonin
        - Use night mode or blue light filters
        - Avoid screens 1 hour before bed

        ### Sleep Tracking
        - Wearable devices can monitor sleep patterns
        - Apps help establish sleep routines
        - Track progress toward sleep goals

        Quality sleep is a cornerstone of health. Small changes in routine and environment can yield significant improvements in sleep quality and daytime functioning.
      `
    },
    {
      id: 5,
      title: 'Hydration: The Forgotten Nutrient',
      category: 'hydration',
      readTime: '4 min',
      difficulty: 'Beginner',
      rating: 4.5,
      author: 'Registered Dietitian Lisa Park',
      excerpt: 'Learn why proper hydration is crucial for health and discover practical ways to stay hydrated.',
      tags: ['Hydration', 'Water Intake', 'Health'],
      featured: false,
      content: `
        # Hydration: The Forgotten Nutrient

        Water is essential for virtually every bodily function and is often overlooked in nutrition discussions.

        ## Why Hydration Matters

        Water plays critical roles in:
        - Temperature regulation
        - Nutrient transport
        - Waste elimination
        - Joint health
        - Cognitive function
        - Physical performance

        ## Daily Water Needs

        Individual requirements vary based on:
        - **Activity level**: More exercise = more water
        - **Climate**: Hot/humid weather increases needs
        - **Health status**: Fever, diarrhea increase requirements
        - **Diet**: High sodium/sugar intake requires more water

        ### General Guidelines
        - **Women**: ~11.5 cups (2.7 liters) total daily
        - **Men**: ~15.5 cups (3.7 liters) total daily
        - Includes water from food and beverages

        ## Signs of Dehydration

        ### Mild Dehydration
        - Thirst
        - Dry mouth
        - Headache
        - Fatigue
        - Dark yellow urine

        ### Severe Dehydration
        - Confusion
        - Rapid heartbeat
        - Fainting
        - Sunken eyes
        - Very dark urine

        ## Hydration Strategies

        ### Daily Habits
        - Start day with a glass of water
        - Keep water bottle visible and accessible
        - Set hourly reminders
        - Drink before, during, and after exercise

        ### Food Sources
        - Fruits (watermelon, oranges, grapes)
        - Vegetables (cucumbers, lettuce, celery)
        - Soups and broths
        - Herbal teas

        ### Special Situations
        - **Exercise**: Drink 16-32 oz per hour
        - **Hot weather**: Increase intake by 50%
        - **Illness**: Replace lost fluids
        - **Travel**: Drink extra during flights

        ## Hydration Myths

        ### Myth: Coffee dehydrates you
        - **Reality**: Moderate coffee consumption counts toward daily intake
        - Caffeine has mild diuretic effect, but benefits usually outweigh

        ### Myth: Thirst is a reliable indicator
        - **Reality**: Thirst lags behind actual dehydration
        - Elderly may have reduced thirst sensation

        ### Myth: All beverages hydrate equally
        - **Reality**: Water is most efficient, but most non-alcoholic drinks contribute

        ## Monitoring Hydration

        ### Simple Tests
        - **Urine color**: Pale yellow = well hydrated
        - **Skin turgor**: Pinch skin, should return quickly
        - **Weight**: Daily weigh-ins show hydration trends

        ### Advanced Monitoring
        - Hydration apps with reminders
        - Smart water bottles that track intake
        - Urine specific gravity testing

        ## Special Considerations

        ### Medical Conditions
        - Kidney disease: May need fluid restrictions
        - Heart conditions: Monitor sodium intake
        - Diabetes: Important for blood sugar management

        ### Age Factors
        - Children: Smaller body size, higher needs per kg
        - Elderly: Reduced thirst, chronic conditions
        - Athletes: Higher requirements for performance

        Proper hydration is fundamental to health and well-being. Make it a priority in your daily routine for optimal physical and mental performance.
      `
    },
    {
      id: 6,
      title: 'Mental Health and Wellness Practices',
      category: 'mental-health',
      readTime: '9 min',
      difficulty: 'Intermediate',
      rating: 4.9,
      author: 'Clinical Psychologist Dr. Amanda Foster',
      excerpt: 'Explore evidence-based mental health strategies and learn to cultivate emotional well-being.',
      tags: ['Mental Health', 'Mindfulness', 'Wellness'],
      featured: false,
      content: `
        # Mental Health and Wellness Practices

        Mental health encompasses emotional, psychological, and social well-being. Proactive care supports resilience and life satisfaction.

        ## Understanding Mental Health

        Mental health exists on a spectrum:
        - **Mental wellness**: Thriving psychological state
        - **Mental health challenges**: Temporary difficulties
        - **Mental health conditions**: Clinical diagnoses requiring treatment

        ## Daily Wellness Practices

        ### Mindfulness & Meditation
        - Start with 5 minutes daily
        - Focus on breath awareness
        - Practice during transitions (morning/evening)
        - Apps like Headspace or Calm for guidance

        ### Physical Activity
        - 30 minutes moderate exercise daily
        - Walking, yoga, or swimming
        - Outdoor activities for added benefits
        - Movement as stress prevention

        ### Social Connection
        - Regular contact with loved ones
        - Join community groups or clubs
        - Volunteer or help others
        - Meaningful relationships buffer stress

        ### Sleep Hygiene
        - Consistent sleep schedule
        - Create relaxing bedtime routine
        - Limit screen time before bed
        - Cool, dark sleeping environment

        ## Stress Management Techniques

        ### Breathing Exercises
        - **4-7-8 Breathing**: Inhale 4, hold 7, exhale 8
        - **Box Breathing**: Equal 4-second phases
        - **Deep Breathing**: Slow, diaphragmatic breaths

        ### Cognitive Strategies
        - Challenge negative thought patterns
        - Practice gratitude journaling
        - Reframe challenges as opportunities
        - Focus on controllable aspects

        ### Relaxation Techniques
        - Progressive muscle relaxation
        - Guided imagery
        - Aromatherapy
        - Warm baths or showers

        ## Building Resilience

        ### Emotional Intelligence
        - Recognize and label emotions
        - Understand triggers and patterns
        - Develop healthy coping strategies
        - Practice self-compassion

        ### Problem-Solving Skills
        - Break problems into manageable steps
        - Consider multiple solutions
        - Learn from setbacks
        - Seek support when needed

        ## Professional Support

        ### When to Seek Help
        - Persistent sadness or anxiety
        - Difficulty with daily functioning
        - Changes in sleep or appetite
        - Thoughts of self-harm
        - Relationship difficulties

        ### Types of Support
        - **Therapy**: Talk therapy, CBT, DBT
        - **Counseling**: Short-term focused support
        - **Psychiatry**: Medication management
        - **Support Groups**: Peer support and shared experiences

        ## Workplace Mental Health

        ### Creating Healthy Work Environment
        - Set boundaries between work and personal time
        - Take regular breaks
        - Practice desk-based wellness activities
        - Build supportive team relationships

        ### Managing Work Stress
        - Prioritize and delegate tasks
        - Practice time management
        - Use stress-reduction techniques
        - Maintain work-life balance

        ## Nutrition and Mental Health

        ### Brain-Healthy Foods
        - Fatty fish (omega-3s)
        - Nuts and seeds
        - Whole grains
        - Leafy greens
        - Dark chocolate (moderation)

        ### Foods to Limit
        - Processed foods high in sugar
        - Excessive caffeine
        - Alcohol (more than moderate amounts)
        - Artificial additives

        ## Technology and Mental Health

        ### Digital Wellness
        - Set screen time limits
        - Use apps mindfully
        - Take digital detox breaks
        - Notice online vs. offline mood differences

        ### Mental Health Apps
        - Mood tracking applications
        - Meditation and mindfulness apps
        - Therapy and counseling platforms
        - Crisis support resources

        ## Self-Care Planning

        ### Creating Your Plan
        1. **Assess current practices**: What works? What needs improvement?
        2. **Set realistic goals**: Start small and build gradually
        3. **Choose activities**: Mix physical, mental, social, and spiritual
        4. **Schedule consistently**: Make self-care a priority
        5. **Track progress**: Notice improvements and adjust as needed

        ### Daily Self-Care Ideas
        - Morning gratitude practice
        - Healthy meal preparation
        - Brief walk during lunch
        - Evening relaxation routine
        - Journaling before bed

        Mental health is an ongoing journey requiring consistent attention and care. Small daily practices create lasting positive changes in emotional well-being and life satisfaction.
      `
    }
  ]

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const featuredArticles = articles.filter(article => article.featured)
  const regularArticles = filteredArticles.filter(article => !article.featured)

  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 animate-fade-in px-1">
      <div className="text-center">
        <div className="inline-flex p-3 bg-green-100 dark:bg-green-900/20 rounded-full mb-3 sm:mb-4">
          <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Health Learning Center
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-2">
          Evidence-based health education, tips, and expert insights for better wellness
        </p>
      </div>

      {/* Search and Filter */}
      <div className="space-y-4">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {categories.map(category => {
            const Icon = category.icon
            const isActive = selectedCategory === category.id
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 touch-manipulation hover:scale-105 active:scale-95 ${
                  isActive
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{category.label}</span>
                <span className="sm:hidden">{category.label.split(' ')[0]}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && selectedCategory === 'all' && !searchQuery && (
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Featured Articles
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {featuredArticles.map(article => (
              <div
                key={article.id}
                className="card p-4 sm:p-6 cursor-pointer hover:shadow-lg transition-all duration-200 touch-manipulation hover:scale-105"
                onClick={() => setSelectedArticle(article)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">
                        Featured
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        article.difficulty === 'Beginner' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                        article.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                        {article.difficulty}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-current text-yellow-400" />
                      <span>{article.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span className="truncate max-w-24">{article.author}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center text-green-600 dark:text-green-400">
                  <span className="text-sm font-medium">Read full article</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Regular Articles */}
      <div>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {selectedCategory === 'all' ? 'All Articles' : `${categories.find(c => c.id === selectedCategory)?.label} Articles`}
          {searchQuery && ` - "${searchQuery}"`}
        </h2>

        {regularArticles.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              No articles found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or category filter
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {regularArticles.map(article => {
              const categoryInfo = categories.find(c => c.id === article.category)
              const Icon = categoryInfo?.icon || BookOpen

              return (
                <div
                  key={article.id}
                  className="card p-4 sm:p-5 cursor-pointer hover:shadow-lg transition-all duration-200 touch-manipulation hover:scale-105"
                  onClick={() => setSelectedArticle(article)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-2 rounded-lg ${categoryInfo ? `bg-${categoryInfo.color.replace('text-', '')}100` : 'bg-gray-100'} flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${categoryInfo?.color || 'text-gray-600'}`} />
                    </div>
                    <div className="flex items-center space-x-1 ml-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        article.difficulty === 'Beginner' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                        article.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                        {article.difficulty}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-3">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{article.readTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 fill-current text-yellow-400" />
                        <span>{article.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {article.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-xs rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center text-green-600 dark:text-green-400">
                    <span className="text-sm font-medium">Read article</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
                  {selectedArticle.title}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  By {selectedArticle.author} • {selectedArticle.readTime} read
                </p>
              </div>
              <button
                onClick={() => setSelectedArticle(null)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 max-h-[calc(90vh-120px)] overflow-y-auto">
              <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none">
                <div dangerouslySetInnerHTML={{
                  __html: selectedArticle.content.replace(/\n/g, '<br>')
                }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Learn
