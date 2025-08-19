import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Michael Chen",
    role: "Retail Trader",
    image: "👨‍💼",
    rating: 5,
    content: "BeOne Percent completely transformed my trading journey. The courses are comprehensive and the community support is incredible. I went from losing money to consistent profits in just 6 months.",
    profit: "+$15,000"
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Part-time Trader",
    image: "👩‍💼",
    rating: 5,
    content: "The risk management strategies I learned here saved me thousands. The instructors are knowledgeable and the content is always up-to-date with current market conditions.",
    profit: "+$8,500"
  },
  {
    id: 3,
    name: "David Rodriguez",
    role: "Day Trader",
    image: "👨‍💻",
    rating: 5,
    content: "I've tried many trading courses, but BeOne Percent stands out. The practical approach and real-world examples make complex concepts easy to understand and apply.",
    profit: "+$22,000"
  },
  {
    id: 4,
    name: "Emily Johnson",
    role: "Swing Trader",
    image: "👩‍🎓",
    rating: 5,
    content: "The psychology courses were a game-changer for me. I learned to control my emotions and stick to my trading plan, which dramatically improved my results.",
    profit: "+$12,000"
  },
  {
    id: 5,
    name: "Robert Kim",
    role: "Options Trader",
    image: "👨‍🏫",
    rating: 5,
    content: "Excellent options trading strategies and risk management. The community is supportive and the instructors are always available to answer questions.",
    profit: "+$18,500"
  },
  {
    id: 6,
    name: "Lisa Thompson",
    role: "Forex Trader",
    image: "👩‍💻",
    rating: 5,
    content: "The forex-specific courses are outstanding. I learned proper money management and technical analysis that I use every day in my trading.",
    profit: "+$9,200"
  }
]

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Success Stories
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Hear from our students who have transformed their trading and achieved financial success 
            through our comprehensive education platform.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-4xl">{testimonial.image}</div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-secondary-green">
                      {testimonial.profit}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Total Profit</div>
                  </div>
                </div>
                <div className="flex items-center mb-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-secondary-yellow fill-current" />
                  ))}
                </div>
                <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                <CardDescription className="text-secondary-green font-medium">
                  {testimonial.role}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Quote className="h-8 w-8 text-gray-300 dark:text-gray-600 absolute -top-2 -left-2" />
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed pl-6">
                    {testimonial.content}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Our Impact in Numbers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-secondary-green mb-2">95%</div>
              <div className="text-gray-600 dark:text-gray-400">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary-yellow mb-2">$2.5M+</div>
              <div className="text-gray-600 dark:text-gray-400">Total Profits Generated</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary-orange mb-2">10,000+</div>
              <div className="text-gray-600 dark:text-gray-400">Students Worldwide</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary-green mb-2">4.9/5</div>
              <div className="text-gray-600 dark:text-gray-400">Average Rating</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-secondary-green to-secondary-yellow rounded-lg p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-xl text-green-100 mb-6 max-w-2xl mx-auto">
              Start your trading journey today and become the next success story. 
              Join thousands of traders who have already transformed their financial future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/signup"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-lg font-medium rounded-md text-secondary-green bg-white hover:bg-gray-100 transition-colors"
              >
                Get Started Free
              </a>
              <a
                href="/courses"
                className="inline-flex items-center justify-center px-8 py-3 border border-white text-lg font-medium rounded-md text-white hover:bg-white hover:text-secondary-green transition-colors"
              >
                Browse Courses
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 