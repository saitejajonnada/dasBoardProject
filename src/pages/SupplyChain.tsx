import DashboardLayout from "@/components/layout/DashboardLayout";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { supplyChainData, inventoryData, shipments } from "@/data/mockData";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const SupplyChain = () => (
  <DashboardLayout title="Supply Chain Management" subtitle="Supplier performance, inventory & logistics">
    {/* Supplier Scorecards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {supplyChainData.map((s, i) => (
        <motion.div
          key={s.supplier}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="bg-card rounded-lg border border-border p-5 shadow-card hover:shadow-card-hover transition-shadow"
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-foreground">{s.supplier}</h3>
              <p className="text-xs text-muted-foreground">{s.category}</p>
            </div>
            <StatusBadge status={s.status} label={s.score >= 90 ? "Preferred" : s.score >= 75 ? "Approved" : "At Risk"} />
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-muted-foreground">Score</span>
              <p className="font-mono font-bold text-foreground text-lg">{s.score}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Lead Time</span>
              <p className="font-mono font-bold text-foreground text-lg">{s.leadTime}d</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Inventory Chart */}
    <div className="bg-card rounded-lg border border-border p-5 shadow-card">
      <h3 className="text-sm font-semibold text-foreground mb-4">Inventory Levels</h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={inventoryData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,88%)" />
          <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
          <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,10%,46%)" />
          <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
          <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
          <Area type="monotone" dataKey="onHand" fill="hsl(174,100%,33%)" fillOpacity={0.2} stroke="hsl(174,100%,33%)" strokeWidth={2} name="On Hand" />
          <Area type="monotone" dataKey="allocated" fill="hsl(213,56%,24%)" fillOpacity={0.15} stroke="hsl(213,56%,24%)" strokeWidth={2} name="Allocated" />
          <Area type="monotone" dataKey="minThreshold" fill="hsl(4,90%,58%)" fillOpacity={0.05} stroke="hsl(4,90%,58%)" strokeWidth={1} strokeDasharray="4 4" name="Min Threshold" />
        </AreaChart>
      </ResponsiveContainer>
    </div>

    {/* Shipments Table */}
    <div className="bg-card rounded-lg border border-border p-5 shadow-card">
      <h3 className="text-sm font-semibold text-foreground mb-4">Shipment Tracker</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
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
              <tr key={s.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                <td className="py-3 font-mono text-foreground">{s.id}</td>
                <td className="py-3 text-foreground">{s.destination}</td>
                <td className="py-3 text-right font-mono">{s.items.toLocaleString()}</td>
                <td className="py-3 text-muted-foreground">{s.eta}</td>
                <td className="py-3">
                  <StatusBadge status={s.status === "In Transit" ? "blue" : s.status === "Customs" ? "yellow" : "green"} label={s.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </DashboardLayout>
);

export default SupplyChain;
