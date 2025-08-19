import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Award, Target, Users, TrendingUp, Shield, Zap } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in everything we do, from course content to customer support."
  },
  {
    icon: Users,
    title: "Community",
    description: "Building a supportive community where traders can learn, grow, and succeed together."
  },
  {
    icon: TrendingUp,
    title: "Innovation",
    description: "Continuously innovating our teaching methods and staying ahead of market trends."
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Operating with the highest ethical standards and transparency in all our dealings."
  },
  {
    icon: Zap,
    title: "Results",
    description: "Focused on delivering measurable results and real trading success for our students."
  },
  {
    icon: Award,
    title: "Quality",
    description: "Providing the highest quality education and resources in the trading industry."
  }
]

const team = [
  {
    name: "Alex Johnson",
    role: "Founder & CEO",
    bio: "Former Wall Street trader with 15+ years of experience in institutional trading.",
    image: "👨‍💼"
  },
  {
    name: "Sarah Chen",
    role: "Head of Education",
    bio: "Certified financial educator with expertise in curriculum development and adult learning.",
    image: "👩‍🏫"
  },
  {
    name: "Mike Rodriguez",
    role: "Lead Trading Strategist",
    bio: "Professional trader specializing in technical analysis and risk management strategies.",
    image: "👨‍💻"
  },
  {
    name: "Emily Watson",
    role: "Community Manager",
    bio: "Passionate about building and nurturing our trading community and support systems.",
    image: "👩‍💬"
  }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-white dark:bg-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            About BeOne Percent
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            We're on a mission to democratize trading education and empower individuals 
            to achieve financial independence through proven strategies and comprehensive learning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Join Our Community
            </Button>
            <Button size="lg" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                At BeOne Percent, we believe that everyone deserves access to high-quality 
                trading education. Our mission is to break down the barriers that have 
                traditionally kept trading knowledge exclusive to the elite.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                We're committed to providing comprehensive, practical, and accessible 
                trading education that empowers individuals to take control of their 
                financial future and achieve consistent profitability in the markets.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Through our innovative learning platform, expert instructors, and 
                supportive community, we're building the next generation of successful traders.
              </p>
            </div>
            <div className="bg-gradient-to-br from-secondary-green to-secondary-yellow p-8 rounded-lg text-white">
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-lg">
                To become the world's leading platform for trading education, 
                helping millions of people achieve financial freedom through 
                the power of knowledge and community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              The principles that guide everything we do at BeOne Percent
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-secondary-green rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>{value.title}</CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    {value.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              The passionate professionals behind BeOne Percent's success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="text-6xl mb-4">{member.image}</div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-secondary-green font-medium">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              BeOne Percent by the Numbers
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">10,000+</div>
              <div className="text-green-100">Active Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">500+</div>
              <div className="text-green-100">Video Lessons</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">95%</div>
              <div className="text-green-100">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">5+</div>
              <div className="text-green-100">Years Experience</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 