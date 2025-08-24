"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import Cpu from "./cpu";
import Network from "./network";

export function TrafficChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch traffic data dynamically
  useEffect(() => {
    const fetchTrafficData = async () => {
      try {
        const response = await fetch("/api/traffic"); // Replace with your actual API endpoint
        const jsonData = await response.json();
        setData(jsonData);
      } catch (error) {
        console.error("Error fetching traffic data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrafficData();

    // Optional: Refetch data every minute
    const interval = setInterval(fetchTrafficData, 60000); // 60 seconds
    return () => clearInterval(interval); // Cleanup on component unmount
  }, []);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-normal">
          Server Traffic Source
        </CardTitle>
        <Button variant="ghost" size="icon">
          ⋮
        </Button>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="text-center">Loading...</div>
        ) : (
          <ChartContainer
            config={{
              traffic1: {
                label: "Traffic 1",
                color: "hsl(var(--primary))",
              },
              traffic2: {
                label: "Traffic 2",
                color: "hsl(var(--secondary))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <Network />
            </ResponsiveContainer>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
