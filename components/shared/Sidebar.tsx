"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Home,
  Search,
  Building2,
  Bell,
  Settings,
  ShoppingBag,
  BarChart3,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Buscar", href: "/dashboard/search", icon: Search },
  { name: "Empresas Seguidas", href: "/dashboard/following", icon: Building2 },
  { name: "Alertas", href: "/dashboard/alerts", icon: Bell },
  { name: "Marketplace", href: "/marketplace", icon: ShoppingBag },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Configurações", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg" />
          <span className="text-xl font-bold">ConectaBR</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-100"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Usage Stats */}
      <div className="p-4 border-t border-gray-200">
        <UsageCard />
      </div>
    </div>
  );
}

function UsageCard() {
  // TODO: Fetch real data with tRPC
  const usage = {
    current: 23,
    limit: 50,
    tier: "FREE",
  };

  const percentage = (usage.current / usage.limit) * 100;

  return (
    <div className="p-3 bg-gray-50 rounded-lg">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">Consultas</span>
        <span className="text-xs text-gray-500">{usage.tier}</span>
      </div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl font-bold">{usage.current}</span>
        <span className="text-sm text-gray-500">/ {usage.limit}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <Link
        href="/pricing"
        className="mt-2 text-xs text-blue-600 hover:underline block text-center"
      >
        Upgrade para ilimitado →
      </Link>
    </div>
  );
}
