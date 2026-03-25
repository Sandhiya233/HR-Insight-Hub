import { TrendingUp, Award, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { MOCK_PERFORMANCE_TRENDS, MOCK_ATTENDANCE } from "@/lib/mock-data";
import { motion } from "framer-motion";

const INSIGHTS = [
  { title: "Performance Improving", desc: "Overall company score rose by 0.5 points this quarter.", icon: TrendingUp, color: "text-green-600", bg: "bg-green-100 dark:bg-green-900/30", badge: "Positive" },
  { title: "Top Performer: Sarah Chen", desc: "Consistently exceeded KPIs for 3 consecutive months.", icon: Award, color: "text-purple-600", bg: "bg-purple-100 dark:bg-purple-900/30", badge: "Excellent" },
  { title: "Attendance Notice", desc: "Sales department attendance dropped by 4% in June.", icon: AlertTriangle, color: "text-orange-600", bg: "bg-orange-100 dark:bg-orange-900/30", badge: "Warning" },
  { title: "Training Completed", desc: "85% of staff completed the new compliance training.", icon: CheckCircle2, color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-900/30", badge: "On Track" },
];

export default function Performance() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-display font-bold text-foreground">AI Performance Insights</h1>
        <p className="text-muted-foreground text-lg">Data-driven analysis of workforce productivity and trends.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {INSIGHTS.map((insight, i) => (
          <motion.div key={insight.title} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1, duration: 0.3 }}>
            <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow h-full">
              <CardContent className="p-6 flex gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${insight.bg}`}>
                  <insight.icon className={`w-6 h-6 ${insight.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-foreground text-lg leading-tight">{insight.title}</h3>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${insight.bg} ${insight.color}`}>
                      {insight.badge}
                    </span>
                  </div>
                  <p className="text-muted-foreground mt-2 text-sm">{insight.desc}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="h-full border-border/50 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="font-display">Company Performance Trend (H1)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[320px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={MOCK_PERFORMANCE_TRENDS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} dy={10} />
                    <YAxis domain={[3, 5]} axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      labelStyle={{ color: 'hsl(var(--foreground))', fontWeight: 'bold', marginBottom: '4px' }}
                    />
                    <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={4} dot={{ r: 6, fill: "hsl(var(--primary))", strokeWidth: 2, stroke: "hsl(var(--background))" }} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="h-full border-border/50 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="font-display">Attendance Rate by Department</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[320px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MOCK_ATTENDANCE} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="department" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} dy={10} />
                    <YAxis domain={[80, 100]} axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                    <Tooltip 
                      cursor={{ fill: 'hsl(var(--muted))' }} 
                      contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                      formatter={(value) => [`${value}%`, 'Attendance']}
                    />
                    <Bar dataKey="rate" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} maxBarSize={60} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
