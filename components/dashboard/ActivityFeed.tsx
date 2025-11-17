"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, TrendingUp, Users, MapPin } from "lucide-react";

export function ActivityFeed() {
  // TODO: Fetch real activity data
  const activities = [
    {
      id: 1,
      type: "CAPITAL_CHANGE",
      company: "Tech Solutions LTDA",
      description: "Capital social aumentou de R$ 100k para R$ 500k",
      time: "2 horas atrás",
      icon: TrendingUp,
    },
    {
      id: 2,
      type: "NEW_PARTNER",
      company: "Inovação Digital S.A.",
      description: "Novo sócio adicionado: João Silva",
      time: "5 horas atrás",
      icon: Users,
    },
    {
      id: 3,
      type: "ADDRESS_CHANGE",
      company: "Consultoria Brasil",
      description: "Endereço alterado para São Paulo, SP",
      time: "1 dia atrás",
      icon: MapPin,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Feed de Atividades</CardTitle>
        <CardDescription>
          Mudanças recentes nas empresas que você segue
        </CardDescription>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Building2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>Nenhuma atividade recente</p>
            <p className="text-sm mt-1">
              Comece seguindo empresas para ver atualizações aqui
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="p-2 bg-blue-50 rounded-lg">
                  <activity.icon className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{activity.company}</p>
                  <p className="text-sm text-gray-600">{activity.description}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
