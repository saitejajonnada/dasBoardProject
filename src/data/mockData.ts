// Production trend data
export const productionTrend = [
  { month: "Jul", output: 12400, target: 13000, yield: 96.2 },
  { month: "Aug", output: 13100, target: 13000, yield: 96.8 },
  { month: "Sep", output: 12800, target: 13500, yield: 95.9 },
  { month: "Oct", output: 14200, target: 13500, yield: 97.1 },
  { month: "Nov", output: 14800, target: 14000, yield: 97.3 },
  { month: "Dec", output: 15800, target: 14500, yield: 97.5 },
];

export const projects = [
  { id: "PRG-101", name: "EV Controller V3 Ramp", health: "green" as const, phase: "Production", site: "Shanghai", progress: 82 },
  { id: "PRG-102", name: "5G Antenna Module NPI", health: "yellow" as const, phase: "NPI", site: "Penang", progress: 58 },
  { id: "PRG-103", name: "Medical Sensor Board", health: "red" as const, phase: "R&D", site: "Munich", progress: 35 },
  { id: "PRG-104", name: "Industrial IoT Gateway", health: "green" as const, phase: "Production", site: "Guadalajara", progress: 91 },
  { id: "PRG-105", name: "Automotive LiDAR PCB", health: "yellow" as const, phase: "NPI", site: "Shanghai", progress: 44 },
];

export const qualityMetrics = [
  { name: "Solder Bridge", count: 42 },
  { name: "Component Shift", count: 31 },
  { name: "Tombstone", count: 24 },
  { name: "Insufficient Solder", count: 18 },
  { name: "Wrong Part", count: 12 },
];

export const capacityUtilization = [
  { line: "SMT Line A", utilization: 92, status: "green" as const },
  { line: "SMT Line B", utilization: 78, status: "yellow" as const },
  { line: "THT Line 1", utilization: 65, status: "yellow" as const },
  { line: "Final Assembly", utilization: 88, status: "green" as const },
  { line: "Test & Pack", utilization: 95, status: "red" as const },
];

export const defectTrend = [
  { week: "W1", aoi: 12, visual: 8, functional: 3 },
  { week: "W2", aoi: 10, visual: 6, functional: 4 },
  { week: "W3", aoi: 15, visual: 9, functional: 2 },
  { week: "W4", aoi: 8, visual: 5, functional: 3 },
  { week: "W5", aoi: 11, visual: 7, functional: 1 },
  { week: "W6", aoi: 9, visual: 4, functional: 2 },
  { week: "W7", aoi: 7, visual: 6, functional: 2 },
  { week: "W8", aoi: 6, visual: 3, functional: 1 },
];

export const oeeData = [
  { shift: "Day Shift", oee: 87, availability: 92, performance: 96, quality: 98 },
  { shift: "Night Shift", oee: 82, availability: 88, performance: 95, quality: 98 },
  { shift: "Weekend", oee: 79, availability: 85, performance: 94, quality: 99 },
];

export const shipments = [
  { id: "SHP-4021", destination: "Detroit, MI", items: 2400, eta: "Mar 12", status: "In Transit" },
  { id: "SHP-4022", destination: "Stuttgart, DE", items: 1800, eta: "Mar 14", status: "Customs" },
  { id: "SHP-4023", destination: "Nagoya, JP", items: 3200, eta: "Mar 18", status: "In Transit" },
  { id: "SHP-4024", destination: "São Paulo, BR", items: 950, eta: "Mar 10", status: "Delivered" },
];

export const supplyChainData = [
  { supplier: "ChipTech Corp", status: "green" as const, leadTime: 12, score: 94, category: "ICs" },
  { supplier: "ConnectAll Ltd", status: "yellow" as const, leadTime: 18, score: 82, category: "Connectors" },
  { supplier: "PCB Masters", status: "green" as const, leadTime: 8, score: 97, category: "PCBs" },
  { supplier: "ResistorWorld", status: "green" as const, leadTime: 6, score: 91, category: "Passives" },
  { supplier: "CasingPro Inc", status: "red" as const, leadTime: 25, score: 68, category: "Enclosures" },
];

export const inventoryData = [
  { month: "Jul", onHand: 45000, allocated: 38000, minThreshold: 20000 },
  { month: "Aug", onHand: 42000, allocated: 39000, minThreshold: 20000 },
  { month: "Sep", onHand: 48000, allocated: 41000, minThreshold: 20000 },
  { month: "Oct", onHand: 51000, allocated: 44000, minThreshold: 20000 },
  { month: "Nov", onHand: 47000, allocated: 43000, minThreshold: 20000 },
  { month: "Dec", onHand: 52000, allocated: 46000, minThreshold: 20000 },
];

export const qualityControlData = {
  controlCharts: [
    { sample: 1, value: 10.02, ucl: 10.15, lcl: 9.85, cl: 10.0 },
    { sample: 2, value: 9.98, ucl: 10.15, lcl: 9.85, cl: 10.0 },
    { sample: 3, value: 10.05, ucl: 10.15, lcl: 9.85, cl: 10.0 },
    { sample: 4, value: 9.92, ucl: 10.15, lcl: 9.85, cl: 10.0 },
    { sample: 5, value: 10.08, ucl: 10.15, lcl: 9.85, cl: 10.0 },
    { sample: 6, value: 10.01, ucl: 10.15, lcl: 9.85, cl: 10.0 },
    { sample: 7, value: 9.95, ucl: 10.15, lcl: 9.85, cl: 10.0 },
    { sample: 8, value: 10.11, ucl: 10.15, lcl: 9.85, cl: 10.0 },
    { sample: 9, value: 9.89, ucl: 10.15, lcl: 9.85, cl: 10.0 },
    { sample: 10, value: 10.03, ucl: 10.15, lcl: 9.85, cl: 10.0 },
  ],
  capaItems: [
    { id: "CAPA-001", title: "Solder paste viscosity OOC", status: "Open", priority: "High", assignee: "J. Chen", dueDate: "Mar 15" },
    { id: "CAPA-002", title: "Component placement offset L2", status: "In Progress", priority: "Medium", assignee: "M. Schmidt", dueDate: "Mar 20" },
    { id: "CAPA-003", title: "Reflow profile deviation", status: "Closed", priority: "High", assignee: "A. Kumar", dueDate: "Mar 05" },
    { id: "CAPA-004", title: "Incoming material contamination", status: "Open", priority: "Critical", assignee: "S. Park", dueDate: "Mar 12" },
  ],
};

export const kanbanData = {
  backlog: [
    { id: "TSK-201", title: "Update BOM for Rev C", priority: "Medium", assignee: "Chen W.", tags: ["Engineering"] },
    { id: "TSK-205", title: "Vendor qualification audit", priority: "High", assignee: "Park S.", tags: ["Quality"] },
  ],
  inProgress: [
    { id: "TSK-198", title: "First article inspection", priority: "High", assignee: "Kumar A.", tags: ["NPI", "Quality"] },
    { id: "TSK-199", title: "Tooling modification Line B", priority: "Critical", assignee: "Schmidt M.", tags: ["Production"] },
    { id: "TSK-202", title: "ECO-4521 implementation", priority: "Medium", assignee: "Chen W.", tags: ["Engineering"] },
  ],
  review: [
    { id: "TSK-195", title: "Yield improvement report Q4", priority: "Low", assignee: "Lee J.", tags: ["Analytics"] },
  ],
  done: [
    { id: "TSK-190", title: "Line A capacity study", priority: "Medium", assignee: "Garcia R.", tags: ["Production"] },
    { id: "TSK-192", title: "Supplier scorecard update", priority: "Low", assignee: "Park S.", tags: ["Supply Chain"] },
  ],
};

export const userRoles = [
  { id: 1, name: "Admin", users: 3, permissions: ["All Modules", "User Management", "Settings", "Data Export"] },
  { id: 2, name: "Plant Manager", users: 5, permissions: ["Dashboard", "Production", "Quality", "Analytics"] },
  { id: 3, name: "Quality Engineer", users: 12, permissions: ["Quality Control", "Analytics", "Documents"] },
  { id: 4, name: "Supply Chain Analyst", users: 8, permissions: ["Supply Chain", "Analytics", "Inventory"] },
  { id: 5, name: "Operator", users: 45, permissions: ["Production View", "Work Orders"] },
  { id: 6, name: "Customer (External)", users: 22, permissions: ["Project Status", "Documents", "Shipments"] },
];

export const integrations = [
  { name: "SAP ERP", status: "connected" as const, lastSync: "2 min ago", dataFlow: "Bi-directional", category: "ERP" },
  { name: "Siemens MES", status: "connected" as const, lastSync: "Real-time", dataFlow: "Inbound", category: "MES" },
  { name: "Teamcenter PLM", status: "connected" as const, lastSync: "15 min ago", dataFlow: "Bi-directional", category: "PLM" },
  { name: "Jira", status: "warning" as const, lastSync: "1 hr ago", dataFlow: "Outbound", category: "Project Mgmt" },
  { name: "Salesforce", status: "disconnected" as const, lastSync: "N/A", dataFlow: "Outbound", category: "CRM" },
  { name: "Power BI", status: "connected" as const, lastSync: "30 min ago", dataFlow: "Outbound", category: "Analytics" },
];

export const productionLines = [
  { id: "L1", name: "SMT Line A", status: "running" as const, efficiency: 94, currentProduct: "EV Controller V3", unitsCompleted: 1240, target: 1500 },
  { id: "L2", name: "SMT Line B", status: "changeover" as const, efficiency: 0, currentProduct: "Changeover", unitsCompleted: 0, target: 0 },
  { id: "L3", name: "THT Line 1", status: "running" as const, efficiency: 78, currentProduct: "IoT Gateway", unitsCompleted: 580, target: 800 },
  { id: "L4", name: "Final Assembly", status: "running" as const, efficiency: 88, currentProduct: "EV Controller V3", unitsCompleted: 1100, target: 1300 },
  { id: "L5", name: "Test & Pack", status: "alarm" as const, efficiency: 62, currentProduct: "Mixed", unitsCompleted: 890, target: 1200 },
  { id: "L6", name: "Rework Station", status: "idle" as const, efficiency: 0, currentProduct: "—", unitsCompleted: 0, target: 0 },
];

export const heatmapData = [
  [92, 88, 95, 78, 85, 91],
  [87, 94, 82, 90, 76, 88],
  [95, 91, 88, 85, 92, 79],
  [80, 86, 93, 89, 84, 96],
];

export const analyticsKPIs = [
  { label: "Avg. Cycle Time", value: "42.3s", trend: -5.2, unit: "seconds" },
  { label: "Throughput", value: "1,580/hr", trend: 8.1, unit: "units" },
  { label: "Scrap Rate", value: "0.8%", trend: -12.3, unit: "percent" },
  { label: "MTBF", value: "186 hrs", trend: 4.5, unit: "hours" },
];
