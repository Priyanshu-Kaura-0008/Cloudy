'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { time: '00:00', usage: 30 },
  { time: '04:00', usage: 25 },
  { time: '08:00', usage: 40 },
  { time: '12:00', usage: 55 },
  { time: '16:00', usage: 45 },
  { time: '20:00', usage: 50 },
  { time: '23:59', usage: 35 },
]

export function CpuUsage({ className }: { className?: string }) {
  return (
    <ResponsiveContainer width="100%" height="100%" className={className}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="usage" stroke="#8884d8" />
      </LineChart>
    </ResponsiveContainer>
  )
}
