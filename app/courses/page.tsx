import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Users, Star, Play } from "lucide-react"

const courses = [
  {
    id: 1,
    title: "Trading Fundamentals",
    description: "Learn the basics of trading, market structure, and essential concepts every trader must know.",
    duration: "4 hours",
    students: 1250,
    rating: 4.8,
    level: "Beginner",
    price: "Free",
    image: "📈"
  },
  {
    id: 2,
    title: "Technical Analysis Mastery",
    description: "Master chart patterns, indicators, and technical analysis techniques used by professional traders.",
    duration: "6 hours",
    students: 890,
    rating: 4.9,
    level: "Intermediate",
    price: "Free",
    image: "📊"
  },
  {
    id: 3,
    title: "Risk Management Strategies",
    description: "Learn how to protect your capital and manage risk effectively in volatile markets.",
    duration: "3 hours",
    students: 650,
    rating: 4.7,
    level: "All Levels",
    price: "Free",
    image: "🛡️"
  },
  {
    id: 4,
    title: "Psychology of Trading",
    description: "Understand the mental aspects of trading and develop the mindset of a successful trader.",
    duration: "2.5 hours",
    students: 450,
    rating: 4.6,
    level: "All Levels",
    price: "Free",
    image: "🧠"
  },
  {
    id: 5,
    title: "Advanced Chart Patterns",
    description: "Deep dive into complex chart patterns and their implications for market direction.",
    duration: "5 hours",
    students: 320,
    rating: 4.9,
    level: "Advanced",
    price: "Free",
    image: "🔍"
  },
  {
    id: 6,
    title: "Trading Psychology & Discipline",
    description: "Build mental resilience and develop the discipline needed for consistent trading success.",
    duration: "3.5 hours",
    students: 280,
    rating: 4.8,
    level: "Intermediate",
    price: "Free",
    image: "💪"
  }
]

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Trading Courses
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Master the art of trading with our comprehensive course library. 
            All courses are free and designed to take you from beginner to expert.
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <Card key={course.id} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="text-4xl mb-4">{course.image}</div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-secondary-green bg-green-100 dark:bg-green-900/20 px-2 py-1 rounded">
                    {course.level}
                  </span>
                  <span className="text-sm font-medium text-secondary-orange">
                    {course.price}
                  </span>
                </div>
                <CardTitle className="text-xl">{course.title}</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  {course.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-secondary-yellow fill-current" />
                    <span className="text-sm font-medium">{course.rating}</span>
                  </div>
                </div>
                <Button className="w-full" variant="secondary">
                  <Play className="h-4 w-4 mr-2" />
                  Start Course
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Start Your Trading Journey?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Join our community of successful traders and gain access to exclusive resources, 
              live trading sessions, and personalized mentorship.
            </p>
            <Button size="lg" className="text-lg px-8 py-3">
              Join Community
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
} 