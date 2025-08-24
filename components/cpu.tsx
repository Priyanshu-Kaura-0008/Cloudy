"use client";

import React, { useEffect, useState } from "react";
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
import moment from "moment"; // Import moment for date formatting

const chartConfig = {
  cpu: {
    label: "CPU Usage",
    color: "#e53e3e",
  },
} satisfies ChartConfig;

function CPU({ data }: { data: { time: number; cpu: number }[] }) {
  const formatXAxis = (tickItem: number) => {
    return moment(tickItem).format("HH:mm:ss"); // Format timestamp as HH:mm:ss
  };

  return (
    <Card className="col-span-4 row-span-4 border border-red-500 shadow-md">
      <CardHeader>
        <CardTitle>CPU</CardTitle>
        <CardDescription>Real-time CPU usage</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart
              data={data}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }} // Adjusted right margin for labels
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f56565" />
              <XAxis
                dataKey="timestamp"
                stroke="#c53030"
                tickFormatter={formatXAxis} // Use the formatter function
                angle={-30} // Rotate labels for better readability if needed
                textAnchor="end" // Adjust text anchor
                interval="preserveStartEnd" // Prevents skipping ticks at start and end
              />
              <YAxis stroke="#c53030" />
              <Tooltip content={<ChartTooltipContent />} />{" "}
              {/* Use Recharts Tooltip */}
              <Line
                type="monotone"
                dataKey="cpu"
                stroke="#e53e3e"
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

export default CPU;
