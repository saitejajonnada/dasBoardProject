import DashboardLayout from "@/components/layout/DashboardLayout";
import KpiCard from "@/components/dashboard/KpiCard";
import { analyticsKPIs, productionTrend, defectTrend, capacityUtilization } from "@/data/mockData";
import { BarChart3, Clock, Zap, Wrench } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";

const icons = [BarChart3, Clock, Zap, Wrench];

const radarData = [
  { metric: "Quality", A: 95, B: 88 },
  { metric: "Delivery", A: 92, B: 85 },
  { metric: "Cost", A: 88, B: 90 },
  { metric: "Safety", A: 97, B: 92 },
  { metric: "Morale", A: 85, B: 80 },
  { metric: "Environment", A: 90, B: 87 },
];

const Analytics = () => (
  <DashboardLayout title="Analytics & Reporting" subtitle="Data-driven insights and performance analysis">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {analyticsKPIs.map((kpi, i) => (
        <KpiCard key={kpi.label} title={kpi.label} value={kpi.value} change={kpi.trend} icon={icons[i]} trend={kpi.trend > 0 ? "up" : "down"} delay={i} />
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4">Production Performance</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={productionTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,88%)" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
            <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
            <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
            <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="output" stroke="hsl(174,100%,33%)" strokeWidth={2} dot={{ r: 3 }} name="Output" />
            <Line type="monotone" dataKey="target" stroke="hsl(20,100%,60%)" strokeWidth={2} strokeDasharray="5 5" name="Target" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4">SQDC Radar — Site Comparison</h3>
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="hsl(220,15%,88%)" />
            <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} />
            <Radar name="Shanghai" dataKey="A" stroke="hsl(174,100%,33%)" fill="hsl(174,100%,33%)" fillOpacity={0.2} />
            <Radar name="Penang" dataKey="B" stroke="hsl(20,100%,60%)" fill="hsl(20,100%,60%)" fillOpacity={0.2} />
            <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ borderRadius: 8, fontSize: 11 }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>

    <div className="bg-card rounded-lg border border-border p-5 shadow-card">
      <h3 className="text-sm font-semibold text-foreground mb-4">Defect Analysis by Type</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={defectTrend}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,88%)" />
          <XAxis dataKey="week" tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
          <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
          <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
          <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="aoi" fill="hsl(190,80%,42%)" name="AOI" radius={[2, 2, 0, 0]} />
          <Bar dataKey="visual" fill="hsl(38,92%,50%)" name="Visual" radius={[2, 2, 0, 0]} />
          <Bar dataKey="functional" fill="hsl(0,72%,51%)" name="Functional" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </DashboardLayout>
);

export default Analytics;
