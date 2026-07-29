import {
  Database,
  Workflow,
  PlayCircle,
  HardDrive,
} from "lucide-react";

export const dashboardStats = [
  {
    id: 1,
    title: "Datasets",
    value: "24",
    subtitle: "+5 this week",
    icon: Database,
  },
  {
    id: 2,
    title: "Pipelines",
    value: "8",
    subtitle: "2 currently running",
    icon: Workflow,
  },
  {
    id: 3,
    title: "Executions",
    value: "134",
    subtitle: "98% success rate",
    icon: PlayCircle,
  },
  {
    id: 4,
    title: "Storage",
    value: "2.3 GB",
    subtitle: "+240 MB this month",
    icon: HardDrive,
  },
];