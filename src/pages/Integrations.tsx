import DashboardLayout from "@/components/layout/DashboardLayout";
import { integrations } from "@/data/mockData";
import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, XCircle, ArrowRightLeft, RefreshCw } from "lucide-react";

const statusIcons = {
  connected: { icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
  warning: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10" },
  disconnected: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10" },
};

const Integrations = () => (
  <DashboardLayout title="Integrations Hub" subtitle="Connected systems and data flow management">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {integrations.map((item, i) => {
        const config = statusIcons[item.status];
        const Icon = config.icon;
        return (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-lg border border-border p-5 shadow-card hover:shadow-card-hover transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`h-10 w-10 rounded-lg ${config.bg} flex items-center justify-center`}>
                <Icon className={`h-5 w-5 ${config.color}`} />
              </div>
              <span className="text-[10px] font-medium text-muted-foreground bg-muted px-2 py-1 rounded">{item.category}</span>
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-1">{item.name}</h3>
            <div className="space-y-2 mt-3">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Last Sync</span>
                <span className="font-medium text-foreground">{item.lastSync}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Data Flow</span>
                <span className="flex items-center gap-1 font-medium text-foreground">
                  <ArrowRightLeft className="h-3 w-3" />{item.dataFlow}
                </span>
              </div>
            </div>
            <button className="mt-4 w-full h-8 rounded-md border border-border text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors flex items-center justify-center gap-1">
              <RefreshCw className="h-3 w-3" />
              {item.status === "disconnected" ? "Connect" : "Sync Now"}
            </button>
          </motion.div>
        );
      })}
    </div>

    {/* Data Flow Diagram */}
    <div className="bg-card rounded-lg border border-border p-6 shadow-card">
      <h3 className="text-sm font-semibold text-foreground mb-4">System Architecture</h3>
      <div className="flex items-center justify-center gap-4 flex-wrap py-8">
        {["ERP", "MES", "PLM", "FactoryIQ", "Analytics", "CRM"].map((sys, i) => (
          <div key={sys} className="flex items-center gap-3">
            <div className={`h-14 w-14 rounded-xl ${i === 3 ? "gradient-primary" : "bg-muted"} flex items-center justify-center text-xs font-bold ${i === 3 ? "text-primary-foreground" : "text-foreground"}`}>
              {sys}
            </div>
            {i < 5 && <div className="w-8 h-0.5 bg-border hidden md:block" />}
          </div>
        ))}
      </div>
    </div>
  </DashboardLayout>
);

export default Integrations;
