import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "green" | "yellow" | "red" | "blue";
  label: string;
}

const statusStyles = {
  green: "bg-success/15 text-success border-success/30",
  yellow: "bg-warning/15 text-warning-foreground border-warning/30",
  red: "bg-destructive/15 text-destructive border-destructive/30",
  blue: "bg-primary/15 text-primary border-primary/30",
};

const dotStyles = {
  green: "bg-success",
  yellow: "bg-warning",
  red: "bg-destructive",
  blue: "bg-primary",
};

const StatusBadge = ({ status, label }: StatusBadgeProps) => (
  <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold border", statusStyles[status])}>
    <span className={cn("h-1.5 w-1.5 rounded-full pulse-live", dotStyles[status])} />
    {label}
  </span>
);

export default StatusBadge;
