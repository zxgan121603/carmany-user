import { Card, CardContent } from "@/components/ui/card"
import { Shield, Brain, Zap } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Trusted Marketplace",
    description: "Every car is verified with detailed history reports and quality inspections for your peace of mind.",
  },
  {
    icon: Brain,
    title: "AI Price Prediction",
    description: "Our advanced AI analyzes market trends to provide accurate price predictions and fair valuations.",
  },
  {
    icon: Zap,
    title: "Easy Selling",
    description: "List your car in minutes with instant price estimates and connect with serious buyers quickly.",
  },
]

export function AboutSection() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose CarMarket?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We combine cutting-edge technology with trusted marketplace practices to deliver the best car buying and
            selling experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="backdrop-blur-md bg-white/20 dark:bg-black/20 border-white/30 dark:border-white/10 hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300 hover:scale-105"
            >
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600/20 rounded-full mb-6">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
