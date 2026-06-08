import DashboardLayout from "@/components/layout/DashboardLayout";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { productionLines, heatmapData, productionTrend } from "@/data/mockData";
import { motion } from "framer-motion";
import { Activity, Zap, AlertTriangle, Pause } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const statusConfig = {
  running: { color: "bg-success", icon: Activity, label: "Running" },
  changeover: { color: "bg-warning", icon: Pause, label: "Changeover" },
  alarm: { color: "bg-destructive", icon: AlertTriangle, label: "Alarm" },
  idle: { color: "bg-muted-foreground", icon: Zap, label: "Idle" },
};

const Production = () => (
  <DashboardLayout title="Production Visibility" subtitle="Real-time factory floor monitoring">
    {/* Production Lines */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {productionLines.map((line, i) => {
        const config = statusConfig[line.status];
        const Icon = config.icon;
        return (
          <motion.div
            key={line.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-lg border border-border p-5 shadow-card hover:shadow-card-hover transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-sm font-semibold text-foreground">{line.name}</h3>
                <p className="text-xs text-muted-foreground">{line.currentProduct}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${config.color} pulse-live`} />
                <span className="text-[10px] font-semibold text-muted-foreground">{config.label}</span>
              </div>
            </div>
            {line.status === "running" || line.status === "alarm" ? (
              <>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Efficiency</span>
                  <span className="font-mono font-semibold text-foreground">{line.efficiency}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-muted overflow-hidden mb-3">
                  <div
                    className={`h-full rounded-full transition-all ${line.efficiency >= 85 ? "bg-success" : line.efficiency >= 70 ? "bg-warning" : "bg-destructive"}`}
                    style={{ width: `${line.efficiency}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{line.unitsCompleted.toLocaleString()} / {line.target.toLocaleString()} units</span>
                  <span className="font-mono">{Math.round((line.unitsCompleted / line.target) * 100)}%</span>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-16">
                <Icon className="h-8 w-8 text-muted-foreground/30" />
              </div>
            )}
          </motion.div>
        );
      })}
    </div>

    {/* Heatmap */}
    <div className="bg-card rounded-lg border border-border p-5 shadow-card">
      <h3 className="text-sm font-semibold text-foreground mb-4">Station Efficiency Heatmap</h3>
      <div className="grid grid-cols-6 gap-1">
        {heatmapData.flat().map((val, i) => (
          <div
            key={i}
            className="aspect-square rounded-md flex items-center justify-center text-[10px] font-mono font-bold transition-transform hover:scale-110 cursor-pointer"
            style={{
              backgroundColor: val >= 90 ? "hsl(122,39%,49%)" : val >= 80 ? "hsl(45,100%,51%)" : "hsl(4,90%,58%)",
              color: val >= 80 ? "hsl(213,32%,12%)" : "white",
              opacity: 0.7 + (val / 100) * 0.3,
            }}
          >
            {val}%
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4 mt-3 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-success" />≥90%</span>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-warning" />80–89%</span>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-destructive" />&lt;80%</span>
      </div>
    </div>

    {/* Throughput Chart */}
    <div className="bg-card rounded-lg border border-border p-5 shadow-card">
      <h3 className="text-sm font-semibold text-foreground mb-4">Monthly Throughput</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={productionTrend}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,88%)" />
          <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
          <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
          <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
          <Line type="monotone" dataKey="output" stroke="hsl(174,100%,33%)" strokeWidth={2} dot={{ r: 4 }} name="Output" />
          <Line type="monotone" dataKey="target" stroke="hsl(20,100%,60%)" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Target" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </DashboardLayout>
);

export default Production;
