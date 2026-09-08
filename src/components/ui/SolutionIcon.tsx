import {
  BarChart3,
  Banknote,
  Bell,
  Boxes,
  CheckSquare,
  ClipboardList,
  Clock,
  Contact,
  Factory,
  FolderOpen,
  Handshake,
  KanbanSquare,
  Landmark,
  LayoutDashboard,
  LayoutPanelLeft,
  Plug,
  Puzzle,
  Receipt,
  ShieldCheck,
  ShoppingCart,
  TrendingUp,
  Truck,
  Users,
  Wallet,
  Warehouse,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  "bar-chart-3": BarChart3,
  banknote: Banknote,
  bell: Bell,
  boxes: Boxes,
  "check-square": CheckSquare,
  "clipboard-list": ClipboardList,
  clock: Clock,
  contact: Contact,
  factory: Factory,
  "folder-open": FolderOpen,
  handshake: Handshake,
  "kanban-square": KanbanSquare,
  landmark: Landmark,
  "layout-dashboard": LayoutDashboard,
  "layout-panel-left": LayoutPanelLeft,
  plug: Plug,
  puzzle: Puzzle,
  receipt: Receipt,
  "shield-check": ShieldCheck,
  "shopping-cart": ShoppingCart,
  "trending-up": TrendingUp,
  truck: Truck,
  users: Users,
  wallet: Wallet,
  warehouse: Warehouse,
  workflow: Workflow,
};

export function SolutionIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? Puzzle;
  return <Icon className={cn("h-5 w-5", className)} aria-hidden="true" />;
}
