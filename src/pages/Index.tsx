import DashboardLayout from "@/components/layout/DashboardLayout";
import KpiCard from "@/components/dashboard/KpiCard";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { Factory, Package, Shield, Wrench } from "lucide-react";
import { productionTrend, projects, qualityMetrics, capacityUtilization, defectTrend, oeeData, shipments } from "@/data/mockData";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ComposedChart
} from "recharts";

const COLORS = ["hsl(190,80%,42%)", "hsl(170,60%,40%)", "hsl(38,92%,50%)", "hsl(280,60%,55%)", "hsl(0,72%,51%)", "hsl(210,80%,55%)"];

const Index = () => (
  <DashboardLayout title="Executive Dashboard" subtitle="Nexgile–FactoryIQ Manufacturing Excellence Portal">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <KpiCard title="Total Output" value="15,800" change={8.2} icon={Factory} trend="up" delay={0} />
      <KpiCard title="First Pass Yield" value="97.5%" change={1.8} icon={Shield} trend="up" delay={1} />
      <KpiCard title="On-Time Delivery" value="94.2%" change={-2.1} icon={Package} trend="down" delay={2} />
      <KpiCard title="Open RMAs" value="12" change={-15} icon={Wrench} trend="up" delay={3} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4">Production Output vs Target</h3>
        <ResponsiveContainer width="100%" height={280}>
          <ComposedChart data={productionTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,88%)" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
            <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
            <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(220,15%,88%)", fontSize: 12 }} />
            <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            <Area type="monotone" dataKey="output" fill="hsl(190,80%,42%)" fillOpacity={0.15} stroke="hsl(190,80%,42%)" strokeWidth={2} name="Output" />
            <Line type="monotone" dataKey="target" stroke="hsl(38,92%,50%)" strokeWidth={2} strokeDasharray="6 3" dot={false} name="Target" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4">OEE by Shift</h3>
        <div className="space-y-4">
          {oeeData.map((s) => (
            <div key={s.shift} className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-foreground">{s.shift}</span>
                <span className="font-mono font-semibold text-primary">{s.oee}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full gradient-primary transition-all" style={{ width: `${s.oee}%` }} />
              </div>
              <div className="flex gap-3 text-[10px] text-muted-foreground">
                <span>A: {s.availability}%</span><span>P: {s.performance}%</span><span>Q: {s.quality}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4">Defect Trend (8 Weeks)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={defectTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,88%)" />
            <XAxis dataKey="week" tick={{ fontSize: 10 }} stroke="hsl(220,10%,46%)" />
            <YAxis tick={{ fontSize: 10 }} stroke="hsl(220,10%,46%)" />
            <Tooltip contentStyle={{ borderRadius: 8, fontSize: 11 }} />
            <Bar dataKey="aoi" stackId="a" fill="hsl(190,80%,42%)" name="AOI" />
            <Bar dataKey="visual" stackId="a" fill="hsl(38,92%,50%)" name="Visual" />
            <Bar dataKey="functional" stackId="a" fill="hsl(0,72%,51%)" name="Functional" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4">Top Defects (Pareto)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={qualityMetrics} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="count" nameKey="name" paddingAngle={3}>
              {qualityMetrics.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: 8, fontSize: 11 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4">Line Capacity Utilization</h3>
        <div className="space-y-3">
          {capacityUtilization.map((line) => (
            <div key={line.line} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-foreground">{line.line}</span>
                <span className="font-mono font-medium">{line.utilization}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${line.status === "green" ? "bg-success" : line.status === "yellow" ? "bg-warning" : "bg-destructive"}`}
                  style={{ width: `${line.utilization}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">Program Portfolio</h3>
          <span className="text-xs text-muted-foreground">{projects.length} active</span>
        </div>
        <div className="space-y-3">
          {projects.map((p) => (
            <div key={p.id} className="flex items-center gap-3 p-3 rounded-md bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
              <StatusBadge status={p.health} label={p.phase} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.id} · {p.site}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-mono font-semibold text-foreground">{p.progress}%</p>
                <div className="w-16 h-1.5 rounded-full bg-border mt-1 overflow-hidden">
                  <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">Active Shipments</h3>
          <span className="text-xs text-muted-foreground">{shipments.length} in transit</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 font-medium text-muted-foreground">ID</th>
                <th className="text-left py-2 font-medium text-muted-foreground">Destination</th>
                <th className="text-right py-2 font-medium text-muted-foreground">Units</th>
                <th className="text-left py-2 font-medium text-muted-foreground">ETA</th>
                <th className="text-left py-2 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {shipments.map((s) => (
                <tr key={s.id} className="border-b border-border/50 hover:bg-muted/30">
                  <td className="py-2.5 font-mono text-foreground">{s.id}</td>
                  <td className="py-2.5 text-foreground">{s.destination}</td>
                  <td className="py-2.5 text-right font-mono">{s.items.toLocaleString()}</td>
                  <td className="py-2.5 text-muted-foreground">{s.eta}</td>
                  <td className="py-2.5">
                    <StatusBadge status={s.status === "In Transit" ? "blue" : s.status === "Customs" ? "yellow" : "green"} label={s.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 pt-4 border-t border-border">
          <h4 className="text-xs font-medium text-muted-foreground mb-2">Monthly Yield Trend</h4>
          <ResponsiveContainer width="100%" height={80}>
            <LineChart data={productionTrend}>
              <Line type="monotone" dataKey="yield" stroke="hsl(170,60%,40%)" strokeWidth={2} dot={{ r: 3, fill: "hsl(170,60%,40%)" }} />
              <YAxis domain={[92, 98]} hide />
              <Tooltip contentStyle={{ borderRadius: 8, fontSize: 11 }} formatter={(v: number) => `${v}%`} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </DashboardLayout>
);

export default Index;
