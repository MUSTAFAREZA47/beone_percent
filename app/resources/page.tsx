import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, ExternalLink, Calculator, BookOpen, ChartBar, Video, FileText } from "lucide-react"

const tradingTools = [
  {
    title: "Position Size Calculator",
    description: "Calculate the optimal position size based on your account size and risk tolerance.",
    icon: Calculator,
    type: "Tool",
    access: "Free"
  },
  {
    title: "Risk-Reward Calculator",
    description: "Determine the risk-reward ratio for your trades and optimize your entries.",
    icon: Calculator,
    type: "Tool",
    access: "Free"
  },
  {
    title: "Profit/Loss Calculator",
    description: "Calculate potential profits and losses for your trading strategies.",
    icon: Calculator,
    type: "Tool",
    access: "Free"
  },
  {
    title: "Market Analysis Templates",
    description: "Professional templates for analyzing markets and documenting your trading plan.",
    icon: FileText,
    type: "Template",
    access: "Free"
  }
]

const educationalResources = [
  {
    title: "Trading Psychology Guide",
    description: "Comprehensive guide to mastering the mental aspects of trading.",
    icon: BookOpen,
    type: "Guide",
    access: "Free",
    download: true
  },
  {
    title: "Technical Analysis Handbook",
    description: "Complete reference guide for technical analysis and chart patterns.",
    icon: ChartBar,
    type: "Handbook",
    access: "Free",
    download: true
  },
  {
    title: "Risk Management Strategies",
    description: "Detailed strategies for protecting your capital and managing risk.",
    icon: BookOpen,
    type: "Strategy Guide",
    access: "Free",
    download: true
  },
  {
    title: "Market Structure Analysis",
    description: "Learn to identify and trade market structure patterns effectively.",
    icon: ChartBar,
    type: "Analysis Guide",
    access: "Free",
    download: true
  }
]

const videoResources = [
  {
    title: "Beginner Trading Basics",
    duration: "45 min",
    views: "2,500+",
    thumbnail: "🎯"
  },
  {
    title: "Advanced Chart Patterns",
    duration: "1h 20min",
    views: "1,800+",
    thumbnail: "📊"
  },
  {
    title: "Risk Management Masterclass",
    duration: "1h 15min",
    views: "2,200+",
    thumbnail: "🛡️"
  },
  {
    title: "Psychology of Successful Traders",
    duration: "55 min",
    views: "1,900+",
    thumbnail: "🧠"
  }
]

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Trading Resources
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Access our comprehensive collection of trading tools, calculators, guides, and educational 
            materials to enhance your trading knowledge and skills.
          </p>
        </div>

        {/* Trading Tools */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Trading Tools & Calculators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tradingTools.map((tool, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary-green rounded-lg flex items-center justify-center mb-4">
                    <tool.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-secondary-green bg-green-100 dark:bg-green-900/20 px-2 py-1 rounded">
                      {tool.type}
                    </span>
                    <span className="text-sm font-medium text-secondary-orange">
                      {tool.access}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{tool.title}</CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    {tool.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="secondary">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Access Tool
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Educational Resources */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Educational Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {educationalResources.map((resource, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary-yellow rounded-lg flex items-center justify-center mb-4">
                    <resource.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-secondary-yellow bg-yellow-100 dark:bg-yellow-900/20 px-2 py-1 rounded">
                      {resource.type}
                    </span>
                    <span className="text-sm font-medium text-secondary-orange">
                      {resource.access}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{resource.title}</CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    {resource.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="secondary">
                    <Download className="h-4 w-4 mr-2" />
                    Download Guide
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Video Resources */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Video Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {videoResources.map((video, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="text-4xl mb-4 text-center">{video.thumbnail}</div>
                  <CardTitle className="text-lg">{video.title}</CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    Duration: {video.duration} • {video.views} views
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="secondary">
                    <Video className="h-4 w-4 mr-2" />
                    Watch Video
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Resource Categories */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Resource Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-secondary-green rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <CardTitle>Learning Materials</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  Comprehensive guides, e-books, and reference materials
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Browse Materials
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-secondary-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calculator className="h-8 w-8 text-white" />
                </div>
                <CardTitle>Trading Tools</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  Calculators, analyzers, and practical trading tools
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Access Tools
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-secondary-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <Video className="h-8 w-8 text-white" />
                </div>
                <CardTitle>Video Content</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  Tutorials, webinars, and educational videos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Watch Videos
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-secondary-green to-secondary-yellow rounded-lg p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Need More Resources?
            </h2>
            <p className="text-xl text-green-100 mb-6 max-w-2xl mx-auto">
              Join our community to access exclusive resources, live sessions, and personalized 
              guidance from experienced traders.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                Join Community
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-secondary-green">
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 