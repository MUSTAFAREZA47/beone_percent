import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, MessageSquare, Video, Calendar, Award, TrendingUp } from "lucide-react"

const communityFeatures = [
  {
    icon: MessageSquare,
    title: "Discussion Forums",
    description: "Join conversations about trading strategies, market analysis, and share your experiences with fellow traders.",
    members: "2,500+ active members"
  },
  {
    icon: Video,
    title: "Live Trading Sessions",
    description: "Watch live trading sessions with professional traders and learn real-time market analysis.",
    sessions: "3 sessions per week"
  },
  {
    icon: Users,
    title: "Mentorship Program",
    description: "Get personalized guidance from experienced traders through our one-on-one mentorship program.",
    mentors: "50+ certified mentors"
  },
  {
    icon: Calendar,
    title: "Trading Challenges",
    description: "Participate in monthly trading challenges and compete with other community members.",
    participants: "500+ monthly participants"
  },
  {
    icon: Award,
    title: "Achievement System",
    description: "Earn badges and recognition for your progress and contributions to the community.",
    badges: "25+ achievement badges"
  },
  {
    icon: TrendingUp,
    title: "Market Updates",
    description: "Get real-time market updates, analysis, and trading opportunities from our expert team.",
    updates: "Daily market insights"
  }
]

const upcomingEvents = [
  {
    title: "Live Trading Session: Technical Analysis",
    date: "Tomorrow, 2:00 PM EST",
    host: "Mike Rodriguez",
    participants: 150
  },
  {
    title: "Risk Management Workshop",
    date: "Friday, 10:00 AM EST",
    host: "Sarah Chen",
    participants: 89
  },
  {
    title: "Community Q&A Session",
    date: "Sunday, 3:00 PM EST",
    host: "Alex Johnson",
    participants: 200
  }
]

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Join Our Trading Community
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Connect with thousands of traders, share experiences, and accelerate your learning 
            through our vibrant and supportive community.
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-secondary-green mb-2">10,000+</div>
            <div className="text-gray-600 dark:text-gray-400">Community Members</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-secondary-yellow mb-2">500+</div>
            <div className="text-gray-600 dark:text-gray-400">Daily Active Users</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-secondary-orange mb-2">50+</div>
            <div className="text-gray-600 dark:text-gray-400">Expert Mentors</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-secondary-green mb-2">24/7</div>
            <div className="text-gray-600 dark:text-gray-400">Community Support</div>
          </div>
        </div>

        {/* Community Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            What You'll Find in Our Community
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {communityFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary-green rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-secondary-green font-medium">
                    {feature.members || feature.sessions || feature.mentors || feature.participants || feature.badges || feature.updates}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Upcoming Community Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-lg">{event.title}</CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    Hosted by {event.host}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <Users className="h-4 w-4" />
                    <span>{event.participants} participants</span>
                  </div>
                  <Button className="w-full" variant="secondary">
                    Join Event
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Community Guidelines */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Community Guidelines
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Be Respectful</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Treat all community members with respect and kindness. Constructive criticism is welcome, 
                but personal attacks are not tolerated.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Share Knowledge</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Contribute to the community by sharing your trading experiences, insights, and helping 
                other members learn and grow.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Stay Professional</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Keep discussions professional and focused on trading. Avoid spam, self-promotion, 
                and off-topic conversations.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Follow Rules</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Adhere to our community rules and guidelines. Violations may result in warnings 
                or removal from the community.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-secondary-green to-secondary-yellow rounded-lg p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Join Our Community?
            </h2>
            <p className="text-xl text-green-100 mb-6 max-w-2xl mx-auto">
              Connect with thousands of traders, access exclusive resources, and accelerate 
              your trading journey with our supportive community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                Join Community
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-secondary-green">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 