import DashboardLayout from "@/components/layout/DashboardLayout";
import { kanbanData, projects } from "@/data/mockData";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { motion } from "framer-motion";
import { useState } from "react";

const priorityColors: Record<string, string> = {
  Critical: "bg-destructive/15 text-destructive",
  High: "bg-accent/15 text-accent",
  Medium: "bg-primary/15 text-primary",
  Low: "bg-muted text-muted-foreground",
};

type KanbanColumn = "backlog" | "inProgress" | "review" | "done";
const columns: { key: KanbanColumn; label: string; color: string }[] = [
  { key: "backlog", label: "Backlog", color: "border-muted-foreground/30" },
  { key: "inProgress", label: "In Progress", color: "border-primary/50" },
  { key: "review", label: "Review", color: "border-warning/50" },
  { key: "done", label: "Done", color: "border-success/50" },
];

const ProjectTracking = () => {
  const [activeTab, setActiveTab] = useState<"kanban" | "portfolio">("kanban");

  return (
    <DashboardLayout title="Project Tracking" subtitle="Kanban boards & program portfolio">
      {/* Tabs */}
      <div className="flex gap-1 bg-muted p-1 rounded-lg w-fit">
        {(["kanban", "portfolio"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === tab ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            {tab === "kanban" ? "Kanban Board" : "Portfolio"}
          </button>
        ))}
      </div>

      {activeTab === "kanban" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {columns.map((col) => (
            <div key={col.key} className={`bg-card rounded-lg border-t-2 ${col.color} border border-border p-4 shadow-card`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">{col.label}</h3>
                <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">{kanbanData[col.key].length}</span>
              </div>
              <div className="space-y-3">
                {kanbanData[col.key].map((task, i) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-background rounded-lg border border-border p-3 cursor-grab hover:shadow-card-hover transition-shadow group"
                    draggable
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-[10px] font-mono text-muted-foreground">{task.id}</span>
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${priorityColors[task.priority]}`}>{task.priority}</span>
                    </div>
                    <p className="text-sm font-medium text-foreground mb-2 group-hover:text-primary transition-colors">{task.title}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1">
                        {task.tags.map((tag) => (
                          <span key={tag} className="text-[9px] bg-muted px-1.5 py-0.5 rounded text-muted-foreground">{tag}</span>
                        ))}
                      </div>
                      <span className="text-[10px] text-muted-foreground">{task.assignee}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-lg border border-border p-5 shadow-card hover:shadow-card-hover transition-shadow flex items-center gap-4"
            >
              <StatusBadge status={p.health} label={p.phase} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.id} · {p.site}</p>
              </div>
              <div className="w-48 hidden md:block">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-mono font-semibold text-foreground">{p.progress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full gradient-primary transition-all" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default ProjectTracking;
