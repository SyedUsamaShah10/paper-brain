"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";

interface ActivityData {
  day: string;
  chats: number;
  messages: number;
}

interface DocumentTypeData {
  name: string;
  value: number;
  color: string;
  [key: string]: string | number;
}

export function ChartSection() {
  const { user } = useAuth();
  const [activityData, setActivityData] = useState<ActivityData[]>([]);
  const [documentTypeData, setDocumentTypeData] = useState<DocumentTypeData[]>(
    []
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChartData = async () => {
      if (!user) return;

      try {
        // Fetch last 7 days of chat activity
        const last7Days = Array.from({ length: 7 }, (_, i) => {
          const date = new Date();
          date.setDate(date.getDate() - (6 - i));
          return date;
        });

        const activityPromises = last7Days.map(async (date) => {
          const startOfDay = new Date(date);
          startOfDay.setHours(0, 0, 0, 0);
          const endOfDay = new Date(date);
          endOfDay.setHours(23, 59, 59, 999);

          // Get chats created on this day
          const { count: chatsCount } = await supabase
            .from("chats")
            .select("*", { count: "exact", head: true })
            .eq("user_id", user.id)
            .gte("created_at", startOfDay.toISOString())
            .lte("created_at", endOfDay.toISOString());

          // Get messages sent on this day
          const { data: userChats } = await supabase
            .from("chats")
            .select("id")
            .eq("user_id", user.id);

          let messagesCount = 0;
          if (userChats && userChats.length > 0) {
            const { count } = await supabase
              .from("messages")
              .select("*", { count: "exact", head: true })
              .in(
                "chat_id",
                userChats.map((c) => c.id)
              )
              .gte("created_at", startOfDay.toISOString())
              .lte("created_at", endOfDay.toISOString());

            messagesCount = count || 0;
          }

          return {
            day: date.toLocaleDateString("en-US", { weekday: "short" }),
            chats: chatsCount || 0,
            messages: messagesCount,
          };
        });

        const activity = await Promise.all(activityPromises);
        setActivityData(activity);

        // Fetch document type distribution
        const { data: documents } = await supabase
          .from("documents")
          .select("file_type")
          .eq("user_id", user.id);

        const typeCounts: Record<string, number> = {};
        documents?.forEach((doc) => {
          const type = getFileTypeLabel(doc.file_type);
          typeCounts[type] = (typeCounts[type] || 0) + 1;
        });

        const total = Object.values(typeCounts).reduce((a, b) => a + b, 0);
        const typeData = Object.entries(typeCounts).map(
          ([name, count], index) => ({
            name,
            value: total > 0 ? Math.round((count / total) * 100) : 0,
            color:
              [
                "hsl(var(--chart-1))",
                "hsl(var(--chart-2))",
                "hsl(var(--chart-3))",
                "hsl(var(--chart-4))",
              ][index] || "hsl(var(--chart-1))",
          })
        );

        setDocumentTypeData(typeData);
      } catch (error) {
        console.error("Error fetching chart data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchChartData();
  }, [user]);

  const getFileTypeLabel = (fileType: string) => {
    if (fileType.includes("pdf")) return "PDF";
    if (fileType.includes("word") || fileType.includes("docx")) return "DOCX";
    if (fileType.includes("text")) return "TXT";
    if (fileType.includes("csv")) return "CSV";
    return "Other";
  };

  if (loading) {
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="p-8 text-center text-muted-foreground">
            Loading charts...
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-8 text-center text-muted-foreground">
            Loading charts...
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Activity</CardTitle>
          <p className="text-sm text-muted-foreground">
            Chats and messages over last 7 days
          </p>
        </CardHeader>
        <CardContent>
          {activityData.every((d) => d.chats === 0 && d.messages === 0) ? (
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              <p>No activity data yet. Start chatting to see your activity!</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={activityData}>
                <XAxis
                  dataKey="day"
                  stroke="#ffffff"
                  tick={{ fill: "#ffffff" }}
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  stroke="#ffffff"
                  tick={{ fill: "#ffffff" }}
                  tickLine={false}
                  axisLine={false}
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#000",
                    border: "1px solid #333",
                    color: "#fff",
                  }}
                  labelStyle={{ color: "#fff" }}
                  itemStyle={{ color: "#fff" }}
                />

                <Line
                  type="monotone"
                  dataKey="chats"
                  stroke="#ffffff"
                  strokeWidth={3}
                  dot={{ fill: "#ffffff", r: 4 }}
                />

                <Line
                  type="monotone"
                  dataKey="messages"
                  stroke="#cccccc"
                  strokeWidth={3}
                  dot={{ fill: "#cccccc", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Document Types</CardTitle>
          <p className="text-sm text-muted-foreground">
            Distribution by format
          </p>
        </CardHeader>
        <CardContent>
          {documentTypeData.length === 0 ? (
            <div className="h-[250px] flex items-center justify-center text-muted-foreground">
              <p>No documents yet. Upload documents to see distribution!</p>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <ResponsiveContainer width="50%" height={250}>
                <ResponsiveContainer width="50%" height={250}>
                  <PieChart>
                    <Pie
                      data={documentTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="#ffffff"
                      strokeWidth={2}
                    >
                      {documentTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#000",
                        border: "1px solid #333",
                        borderRadius: "var(--radius)",
                      }}
                      labelStyle={{ color: "#fff" }} // ✅ text white
                      itemStyle={{ color: "#fff" }} // ✅ text white
                    />
                    <Legend
                      wrapperStyle={{ color: "#fff" }} // ✅ legend text white
                    />
                  </PieChart>
                </ResponsiveContainer>
              </ResponsiveContainer>

              <div className="space-y-4">
                {documentTypeData.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-2xl font-semibold">{item.value}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
