"use client";

import React from "react";
import {
  Line,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import moment from 'moment';

const chartConfig = {
  memory: {
    label: "Memory Usage",
    color: "#3182ce",
  },
} satisfies ChartConfig;

function Memory({ data }: { data: { time: number; memory: number }[] }) {
    const formatXAxis = (tickItem: number) => {
        return moment(tickItem).format('HH:mm:ss');
    };

  return (
    <Card className="col-span-4 row-span-4 border border-blue-500 shadow-md">
      <CardHeader>
        <CardTitle>Memory</CardTitle>
        <CardDescription>Real-time memory usage</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart
              data={data}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e0" />
              <XAxis
                dataKey="timestamp"
                stroke="#2b6cb0"
                tickFormatter={formatXAxis}
                angle={-30}
                textAnchor="end"
                interval="preserveStartEnd"
              />
              <YAxis stroke="#2b6cb0" />
              <Tooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="memory"
                stroke="#3182ce"
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="text-sm text-gray-600">
          Updated in real-time. Data refreshed every 5 seconds.
        </div>
      </CardFooter>
    </Card>
  );
}

export default Memory;