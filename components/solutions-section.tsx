import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Cloud, Shield, DollarSign } from 'lucide-react'
import { motion } from 'framer-motion'

export function SolutionsSection() {
  return (
    <section id="solutions" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gradient">Comprehensive Cloud Monitoring Solutions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <SolutionCard
            icon={<Cloud className="h-8 w-8 text-blue-400" />}
            title="Multi-Cloud Support"
            description="Monitor resources across AWS, Azure, Google Cloud, and other platforms from a single unified dashboard."
            delay={0.2}
          />
          <SolutionCard
            icon={<Shield className="h-8 w-8 text-blue-400" />}
            title="Security Monitoring"
            description="Ensure your cloud infrastructure is secure with real-time threat detection, firewall monitoring, and automated compliance checks."
            delay={0.4}
          />
          <SolutionCard
            icon={<DollarSign className="h-8 w-8 text-blue-400" />}
            title="Cost Optimization"
            description="Analyze cloud resource usage and optimize for cost efficiency. Avoid overspending by identifying idle resources and right-sizing your deployments."
            delay={0.6}
          />
        </div>
      </div>
    </section>
  )
}

function SolutionCard({ icon, title, description, delay }: { icon: React.ReactNode; title: string; description: string; delay: number }) {
  return (
    // <motion.div
    //   initial={{ opacity: 0, y: 20 }}
    //   animate={{ opacity: 1, y: 0 }}
    //   transition={{ duration: 0.5, delay }}
    // >
    <div>
      <Card className="glassmorphism hover-lift">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-400">
            {icon}
            <span>{title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-gray-300">{description}</CardDescription>
        </CardContent>
      </Card>
      </div>

   
  )
}

