import DashboardLayout from "@/components/layout/DashboardLayout";
import { userRoles } from "@/data/mockData";
import { motion } from "framer-motion";
import { Users, ShieldCheck, Eye, Settings } from "lucide-react";

const roleIcons = [ShieldCheck, Users, Eye, Settings, Users, Eye];

const UserRoles = () => (
  <DashboardLayout title="User Role Management" subtitle="Access control and permission management">
    {/* Stats */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        { label: "Total Users", value: "95", icon: Users },
        { label: "Roles", value: "6", icon: ShieldCheck },
        { label: "Active Sessions", value: "42", icon: Eye },
        { label: "Pending Invites", value: "7", icon: Settings },
      ].map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="bg-card rounded-lg border border-border p-4 shadow-card text-center"
        >
          <stat.icon className="h-5 w-5 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground font-mono">{stat.value}</p>
          <p className="text-xs text-muted-foreground">{stat.label}</p>
        </motion.div>
      ))}
    </div>

    {/* Roles Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {userRoles.map((role, i) => {
        const Icon = roleIcons[i % roleIcons.length];
        return (
          <motion.div
            key={role.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-lg border border-border p-5 shadow-card hover:shadow-card-hover transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">{role.users} users</span>
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-3">{role.name}</h3>
            <div className="flex flex-wrap gap-1">
              {role.permissions.map((perm) => (
                <span key={perm} className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{perm}</span>
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>

    {/* Permission Matrix Preview */}
    <div className="bg-card rounded-lg border border-border p-5 shadow-card">
      <h3 className="text-sm font-semibold text-foreground mb-4">Permission Matrix</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 font-medium text-muted-foreground">Module</th>
              {userRoles.slice(0, 4).map((r) => (
                <th key={r.id} className="text-center py-2 font-medium text-muted-foreground">{r.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {["Dashboard", "Production", "Quality", "Supply Chain", "Analytics", "User Mgmt"].map((mod) => (
              <tr key={mod} className="border-b border-border/50">
                <td className="py-2.5 text-foreground font-medium">{mod}</td>
                {userRoles.slice(0, 4).map((role) => (
                  <td key={role.id} className="text-center py-2.5">
                    {role.permissions.some(p => mod.toLowerCase().includes(p.toLowerCase().split(" ")[0]) || p === "All Modules") ? (
                      <span className="inline-block h-4 w-4 rounded-full bg-success/20 text-success text-[10px] leading-4">✓</span>
                    ) : (
                      <span className="inline-block h-4 w-4 rounded-full bg-muted text-muted-foreground text-[10px] leading-4">—</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </DashboardLayout>
);

export default UserRoles;
