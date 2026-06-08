import DashboardLayout from "@/components/layout/DashboardLayout";
import { qualityControlData, qualityMetrics } from "@/data/mockData";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, Cell } from "recharts";

const COLORS = ["hsl(190,80%,42%)", "hsl(170,60%,40%)", "hsl(38,92%,50%)", "hsl(280,60%,55%)", "hsl(0,72%,51%)"];

const capaPriorityColors: Record<string, string> = {
  Critical: "bg-destructive/15 text-destructive",
  High: "bg-accent/15 text-accent",
  Medium: "bg-primary/15 text-primary",
};

const capaStatusColors: Record<string, string> = {
  Open: "bg-destructive/10 text-destructive",
  "In Progress": "bg-warning/10 text-warning-foreground",
  Closed: "bg-success/10 text-success",
};

const QualityControl = () => (
  <DashboardLayout title="Quality Control" subtitle="Real-time quality metrics and CAPA management">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Control Chart */}
      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4">X-Bar Control Chart</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={qualityControlData.controlCharts}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,88%)" />
            <XAxis dataKey="sample" tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
            <YAxis domain={[9.8, 10.2]} tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
            <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
            <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="ucl" stroke="hsl(4,90%,58%)" strokeWidth={1} strokeDasharray="4 4" dot={false} name="UCL" />
            <Line type="monotone" dataKey="lcl" stroke="hsl(4,90%,58%)" strokeWidth={1} strokeDasharray="4 4" dot={false} name="LCL" />
            <Line type="monotone" dataKey="cl" stroke="hsl(122,39%,49%)" strokeWidth={1} strokeDasharray="2 2" dot={false} name="CL" />
            <Line type="monotone" dataKey="value" stroke="hsl(174,100%,33%)" strokeWidth={2} dot={{ r: 4, fill: "hsl(174,100%,33%)" }} name="Measurement" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Pareto Chart */}
      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4">Defect Pareto</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={qualityMetrics} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,88%)" />
            <XAxis type="number" tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
            <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} width={120} stroke="hsl(220,10%,46%)" />
            <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
            <Bar dataKey="count" radius={[0, 4, 4, 0]}>
              {qualityMetrics.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>

    {/* CAPA Table */}
    <div className="bg-card rounded-lg border border-border p-5 shadow-card">
      <h3 className="text-sm font-semibold text-foreground mb-4">CAPA Tracker</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 font-medium text-muted-foreground">ID</th>
              <th className="text-left py-2 font-medium text-muted-foreground">Title</th>
              <th className="text-left py-2 font-medium text-muted-foreground">Priority</th>
              <th className="text-left py-2 font-medium text-muted-foreground">Status</th>
              <th className="text-left py-2 font-medium text-muted-foreground">Assignee</th>
              <th className="text-left py-2 font-medium text-muted-foreground">Due</th>
            </tr>
          </thead>
          <tbody>
            {qualityControlData.capaItems.map((item, i) => (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="border-b border-border/50 hover:bg-muted/30 transition-colors"
              >
                <td className="py-3 font-mono text-foreground">{item.id}</td>
                <td className="py-3 text-foreground">{item.title}</td>
                <td className="py-3"><span className={`text-xs font-semibold px-2 py-1 rounded ${capaPriorityColors[item.priority]}`}>{item.priority}</span></td>
                <td className="py-3"><span className={`text-xs font-semibold px-2 py-1 rounded ${capaStatusColors[item.status]}`}>{item.status}</span></td>
                <td className="py-3 text-muted-foreground">{item.assignee}</td>
                <td className="py-3 font-mono text-muted-foreground">{item.dueDate}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </DashboardLayout>
);

export default QualityControl;
