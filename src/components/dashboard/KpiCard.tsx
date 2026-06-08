import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface KpiCardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
  trend: "up" | "down";
  delay?: number;
}

const KpiCard = ({ title, value, change, icon: Icon, trend, delay = 0 }: KpiCardProps) => {
  const [displayValue, setDisplayValue] = useState("—");

  useEffect(() => {
    const timer = setTimeout(() => setDisplayValue(value), delay * 100 + 300);
    return () => clearTimeout(timer);
  }, [value, delay]);

  const isPositive = (trend === "up" && change > 0) || (trend === "down" && change < 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.1, duration: 0.4 }}
      className="bg-card rounded-lg border border-border p-5 shadow-card hover:shadow-card-hover transition-shadow group"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold text-foreground mt-1 font-mono animate-count">{displayValue}</p>
        </div>
        <div className="h-10 w-10 rounded-lg gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
          <Icon className="h-5 w-5 text-primary-foreground" />
        </div>
      </div>
      <div className="flex items-center gap-1 mt-3">
        {isPositive ? (
          <TrendingUp className="h-3.5 w-3.5 text-success" />
        ) : (
          <TrendingDown className="h-3.5 w-3.5 text-destructive" />
        )}
        <span className={`text-xs font-semibold ${isPositive ? "text-success" : "text-destructive"}`}>
          {Math.abs(change)}%
        </span>
        <span className="text-xs text-muted-foreground ml-1">vs last month</span>
      </div>
    </motion.div>
  );
};

export default KpiCard;
