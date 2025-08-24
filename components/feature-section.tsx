import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import { Activity, Bell, BarChart } from "lucide-react";

export function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gradient">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Activity className="h-8 w-8 text-blue-400" />}
            title="Real-Time Monitoring"
            description="Get real-time insights into your cloud infrastructure, including CPU usage, memory, network performance, and more."
            delay={0.2}
          />
          <FeatureCard
            icon={<Bell className="h-8 w-8 text-blue-400" />}
            title="Alerts and Notifications"
            description="Receive instant alerts when issues arise, such as performance degradation, downtime, or security threats."
            delay={0.4}
          />
          <FeatureCard
            icon={<BarChart className="h-8 w-8 text-blue-400" />}
            title="Performance Metrics"
            description="Track key metrics such as uptime, CPU and memory usage, network latency, and more for optimal cloud management."
            delay={0.6}
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <div
    //   initial={{ opacity: 0, y: 20 }}
    //   animate={{ opacity: 1, y: 0 }}
    //   transition={{ duration: 0.5, delay }}
    >
      <Card className="glassmorphism hover-lift">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-400">
            {icon}
            <span>{title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-gray-300">
            {description}
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
