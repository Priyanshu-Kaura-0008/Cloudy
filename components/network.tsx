// "use client";

// import React, { useEffect, useState } from "react";
// import { TrendingUp } from "lucide-react";
// import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   ChartConfig,
//   ChartContainer,
//   ChartTooltip,
//   ChartTooltipContent,
// } from "@/components/ui/chart";

// const chartConfig = {
//   desktop: {
//     label: "Desktop",
//     color: "#6b46c1", // Purple color for chart line and fill
//   },
// } satisfies ChartConfig;

// function Network({data}:{data:any}) {

//   return (
//     <Card className="col-span-4 row-span-4 border border-purple-600 shadow-md">
//       <CardHeader className="text-purple-600">
//         <CardTitle className="text-lg font-bold">Network</CardTitle>
//         <CardDescription className="text-gray-600">
//           Showing total visitors for the last 6 months
//         </CardDescription>
//       </CardHeader>
//       <CardContent>
//         <ChartContainer config={chartConfig}>
//           <AreaChart
//             accessibilityLayer
//             data={data}
//             margin={{
//               left: 12,
//               right: 12,
//             }}
//           >
//             <CartesianGrid
//               vertical={false}
//               strokeDasharray="3 3"
//               stroke="#d6bcfa"
//             />
//             <XAxis
//               dataKey="timestamp"
//               tickLine={false}
//               axisLine={false}
//               tickMargin={8}
//               tickFormatter={(value) => value.slice(0, 3)}
//               stroke="#805ad5" // Purple shade for X-axis labels
//             />
//             <ChartTooltip
//               cursor={{ fill: "#d6bcfa", opacity: 0.3 }} // Purple cursor background
//               content={<ChartTooltipContent indicator="dot" hideLabel />}
//             />
//             <Area
//               dataKey="network"
//               type="linear"
//               fill="#6b46c1" // Purple fill for area
//               fillOpacity={0.4}
//               stroke="#6b46c1" // Purple stroke for line
//             />
//           </AreaChart>
//         </ChartContainer>
//       </CardContent>
//       <CardFooter>
//         <div className="flex w-full items-start gap-2 text-sm">
//           <div className="grid gap-2">
//             <div className="flex items-center gap-2 font-medium leading-none text-purple-700">
//               Trending up by 5.2% this month
//               <TrendingUp className="h-4 w-4 text-green-500" />
//             </div>
//             <div className="flex items-center gap-2 leading-none text-gray-500">
//               January - June 2024
//             </div>
//           </div>
//         </div>
//       </CardFooter>
//     </Card>
//   );
// }

// export default Network;

"use client";

import React from "react";
import { TrendingUp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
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

// Define your raw data
const rawData = [
  "2",
  "4",
  "3",
  "13",
  "0",
  "7",
  "1",
  "3",
  "11",
  "2",
  "8",
  "0",
  "8",
  "8",
  "0",
  "7",
  "9",
  "8",
];

// Function to generate timestamps for the last hour, spaced evenly
const generateTimestamps = (dataLength: number) => {
  const timestamps = [];
  const currentDate = new Date();
  const interval = (60 * 60 * 1000) / dataLength; // Interval in milliseconds

  for (let i = 0; i < dataLength; i++) {
    const time = new Date(
      currentDate.getTime() - interval * (dataLength - i - 1),
    );
    timestamps.push(
      time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    );
  }

  return timestamps;
};

// Map your raw data to a structured format with timestamps

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "#6b46c1", // Purple color for chart line and fill
  },
} satisfies ChartConfig;

function Network({ data_1 }: { data_1?: any }) {
  if (!data_1) {
    var data = rawData.map((value: any, index: any) => ({
      timestamp: generateTimestamps(rawData.length)[index],
      network: parseInt(value, 10), // Convert the string data to integers
    }));
  } else {
    data = data_1.map((value: any, index: any) => ({
      timestamp: generateTimestamps(rawData.length)[index],
      network: parseInt(value, 10), // Convert the string data to integers
    }));
  }
  return (
    <Card className="col-span-4 row-span-4 border border-purple-600 shadow-md">
      <CardHeader className="text-purple-600">
        <CardTitle className="text-lg font-bold">Network Usage</CardTitle>
        <CardDescription className="text-gray-600">
          Showing No of Connections
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              stroke="#d6bcfa"
            />
            <XAxis
              dataKey="timestamp"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              stroke="#805ad5" // Purple shade for X-axis labels
            />
            <ChartTooltip
              cursor={{ fill: "#d6bcfa", opacity: 0.3 }} // Purple cursor background
              content={<ChartTooltipContent indicator="dot" hideLabel />}
            />
            <Area
              dataKey="network"
              type="linear"
              fill="#6b46c1" // Purple fill for area
              fillOpacity={0.4}
              stroke="#6b46c1" // Purple stroke for line
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 font-medium leading-none text-purple-700">
              Trending up by 5.2% this month
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <div className="flex items-center gap-2 leading-none text-gray-500"></div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}

export default Network;
