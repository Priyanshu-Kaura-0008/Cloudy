import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrafficChart } from "./traffic-chart";
import Network from "./network";
import Memory from "./memory";
import Disk from "./disk";
import Cpu from "./cpu";
import CPU from "./cpu";

export function Metrics({
  network,
  memory,
  disk,
}: {
  network: any;
  memory: any;
  disk: any;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Network data_1={network} />
        <Memory data={memory} />
      </div>
      <div className="grid gap-4 md:grid-cols-1">
        <Disk data={disk} />
      </div>
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: number;
  label: string;
  color: "primary" | "secondary";
}

function MetricCard({ title, value, label, color }: MetricCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <div className="relative size-24">
            <svg className="size-24">
              <circle
                className="stroke-muted"
                strokeWidth="12"
                fill="none"
                cx="48"
                cy="48"
                r="42"
              />
              <circle
                className={`stroke-${color}`}
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
                cx="48"
                cy="48"
                r="42"
                strokeDasharray="264"
                strokeDashoffset={264 - (264 * value) / 100}
                transform="rotate(-90 48 48)"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold">{value}%</span>
            </div>
          </div>
          <div>
            <div className="text-sm font-medium">{label}</div>
            {title === "CPU Daily Usage" && (
              <div className="text-lg font-bold text-green-600">Good</div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
