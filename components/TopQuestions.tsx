"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const topQuestions = [
  { question: "How do neural networks learn?", count: 342 },
  { question: "What is deep learning?", count: 298 },
  { question: "Explain gradient descent", count: 256 },
  { question: "What are transformers in AI?", count: 234 },
  { question: "How does NLP work?", count: 189 },
];

export function TopQuestions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Questions</CardTitle>
        <p className="text-sm text-muted-foreground">
          Most frequently asked questions this week
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={topQuestions} layout="vertical">
            {/* X Axis */}
            <XAxis
              type="number"
              stroke="#ffffff" // ✅ white axis line
              tick={{ fill: "#ffffff" }} // ✅ white tick labels
              fontSize={12}
            />

            {/* Y Axis */}
            <YAxis
              type="category"
              dataKey="question"
              stroke="#ffffff" // ✅ white axis line
              tick={{ fill: "#ffffff" }} // ✅ white tick labels
              fontSize={12}
              width={200}
              tickLine={false}
              axisLine={false}
            />

            {/* Tooltip */}
            <Tooltip
              contentStyle={{
                backgroundColor: "#111", // dark background
                border: "1px solid #333",
                borderRadius: "var(--radius)",
                color: "#fff",
              }}
              labelStyle={{ color: "#fff" }}
              itemStyle={{ color: "#fff" }}
            />

            {/* Bar */}
            <Bar
              dataKey="count"
              fill="#bbbbbb" // ✅ slightly muted white
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
