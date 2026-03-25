import { Users, UserCheck, UserMinus, CalendarHeart, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

const STATS = [
  { title: "Total Employees", value: "248", icon: Users, color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-900/30" },
  { title: "Active", value: "210", icon: UserCheck, color: "text-green-600", bg: "bg-green-100 dark:bg-green-900/30" },
  { title: "Inactive", value: "26", icon: UserMinus, color: "text-slate-600", bg: "bg-slate-100 dark:bg-slate-800" },
  { title: "On Leave", value: "12", icon: CalendarHeart, color: "text-orange-600", bg: "bg-orange-100 dark:bg-orange-900/30" },
];

const DEPT_DATA = [
  { name: 'Engineering', count: 85 },
  { name: 'Sales', count: 42 },
  { name: 'Marketing', count: 38 },
  { name: 'Design', count: 24 },
  { name: 'HR', count: 18 },
  { name: 'Product', count: 41 },
];

const RECENT_ACTIVITY = [
  { id: 1, action: "Sarah Chen applied for Annual Leave", time: "2 hours ago" },
  { id: 2, action: "New employee Michael Chang onboarded", time: "5 hours ago" },
  { id: 3, action: "Q1 Performance Reviews published", time: "1 day ago" },
  { id: 4, action: "Updated Engineering Dept Handbook", time: "1 day ago" },
  { id: 5, action: "Emma Wilson returned from leave", time: "2 days ago" },
];

export default function Dashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-display font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground text-lg">Welcome back. Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, i) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1, duration: 0.4 }}>
            <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stat.bg}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-3xl font-display font-bold text-foreground">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="lg:col-span-2">
          <Card className="h-full border-border/50 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="font-display">Headcount by Department</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DEPT_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                    <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={50} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
          <Card className="h-full border-border/50 shadow-sm overflow-hidden">
            <CardHeader className="bg-muted/30 pb-4 border-b">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                <CardTitle className="font-display text-lg">Recent Activity</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border/50">
                {RECENT_ACTIVITY.map((activity) => (
                  <div key={activity.id} className="p-4 hover:bg-muted/30 transition-colors flex flex-col gap-1">
                    <p className="text-sm font-medium text-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
