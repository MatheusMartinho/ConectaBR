"use client";

import { Card, CardContent } from "@/components/ui/card";
import { trpc } from "@/lib/trpc/client";
import { Building2, Search, Bell, TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function StatsCards() {
  const { data: stats, isLoading } = trpc.user.getStats.useQuery();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: "Empresas Seguidas",
      value: stats?.followingCount || 0,
      icon: Building2,
      color: "blue",
      trend: "+3 esta semana",
    },
    {
      title: "Consultas Restantes",
      value: stats?.apiCallsRemaining || 0,
      icon: Search,
      color: "cyan",
      trend: `${stats?.tier} plan`,
    },
    {
      title: "Alertas Novos",
      value: stats?.unreadAlerts || 0,
      icon: Bell,
      color: "orange",
      trend: "última hora",
    },
    {
      title: "Buscas Este Mês",
      value: stats?.searchesThisMonth || 0,
      icon: TrendingUp,
      color: "green",
      trend: "+12% vs mês anterior",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {card.title}
                </p>
                <p className="text-3xl font-bold mt-2">{card.value}</p>
                <p className="text-xs text-gray-500 mt-1">{card.trend}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50 text-blue-600">
                <card.icon className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
