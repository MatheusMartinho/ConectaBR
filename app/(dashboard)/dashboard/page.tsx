"use client";

import { useSession } from "next-auth/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, TrendingUp, Building2, Bell, ArrowUpRight, ArrowDownRight, Sparkles, Users, DollarSign, Activity } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const firstName = session.user?.name?.split(" ")[0] || "Usuário";

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Olá, {firstName}! 👋
            </h1>
            <p className="text-blue-100 text-lg">
              Bem-vindo de volta. Veja o que está acontecendo hoje.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Button variant="secondary" size="lg">
              <Sparkles className="w-5 h-5 mr-2" />
              Buscar com IA
            </Button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Buscar empresas por CNPJ, nome, cidade..."
              className="pl-10 h-12 text-lg"
            />
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Empresas Seguidas"
          value="23"
          change="+12%"
          trend="up"
          icon={<Building2 className="w-6 h-6" />}
          color="blue"
        />
        <StatCard
          title="Consultas Restantes"
          value="27"
          subtitle="de 50 este mês"
          icon={<Search className="w-6 h-6" />}
          color="green"
        />
        <StatCard
          title="Alertas Novos"
          value="8"
          change="3 hoje"
          trend="neutral"
          icon={<Bell className="w-6 h-6" />}
          color="orange"
        />
        <StatCard
          title="Buscas com IA"
          value="15"
          subtitle="de 10/dia"
          icon={<Sparkles className="w-6 h-6" />}
          color="purple"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Feed de Atividades</CardTitle>
                  <CardDescription>Atualizações das empresas que você segue</CardDescription>
                </div>
                <Button variant="ghost" size="sm">Ver todas</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <ActivityItem
                  company="Nubank S.A."
                  action="Aumento de capital social"
                  description="Capital aumentado de R$ 1,5 bi para R$ 2,1 bi"
                  time="2 horas atrás"
                  type="capital"
                  trend="up"
                />
                <ActivityItem
                  company="Magazine Luiza S.A."
                  action="Novo sócio adicionado"
                  description="João Silva entrou como sócio (15% participação)"
                  time="5 horas atrás"
                  type="partner"
                />
                <ActivityItem
                  company="iFood"
                  action="Nova filial aberta"
                  description="Filial inaugurada em Porto Alegre - RS"
                  time="1 dia atrás"
                  type="location"
                />
                <ActivityItem
                  company="Stone Pagamentos"
                  action="Mudança de endereço"
                  description="Sede transferida para novo escritório em SP"
                  time="2 dias atrás"
                  type="location"
                />
                <ActivityItem
                  company="Gympass"
                  action="Processo judicial"
                  description="Nova ação trabalhista registrada"
                  time="3 dias atrás"
                  type="legal"
                  trend="down"
                />
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-6 mt-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Empresas Ativas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">23</div>
                <p className="text-sm text-gray-600 mt-1">
                  Que você está monitorando
                </p>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">São Paulo</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-gray-600">Rio de Janeiro</span>
                    <span className="font-medium">6</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-gray-600">Outras</span>
                    <span className="font-medium">5</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Atividade Recente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">47</div>
                <p className="text-sm text-gray-600 mt-1">
                  Eventos nos últimos 30 dias
                </p>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center gap-2">
                    <div className="flex-1">
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 rounded-full" style={{ width: "65%" }} />
                      </div>
                    </div>
                    <span className="text-sm font-medium">65%</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">
                    mais ativo que o mês passado
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Followed Companies */}
          <Card>
            <CardHeader>
              <CardTitle>Empresas Seguidas</CardTitle>
              <CardDescription>Monitoramento ativo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <CompanyItem
                  name="Nubank"
                  cnpj="18.236.120/0001-58"
                  location="São Paulo, SP"
                  status="ATIVA"
                />
                <CompanyItem
                  name="iFood"
                  cnpj="14.380.200/0001-21"
                  location="São Paulo, SP"
                  status="ATIVA"
                />
                <CompanyItem
                  name="Stone Pagamentos"
                  cnpj="16.501.555/0001-57"
                  location="São Paulo, SP"
                  status="ATIVA"
                />
                <CompanyItem
                  name="Gympass"
                  cnpj="11.905.516/0001-06"
                  location="São Paulo, SP"
                  status="ATIVA"
                />
              </div>
              <Button variant="ghost" className="w-full mt-4" asChild>
                <Link href="/dashboard/following">Ver todas (23)</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Opportunities */}
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <CardTitle className="text-blue-900">Oportunidades</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-white rounded-lg border border-blue-200">
                  <p className="text-sm font-medium text-blue-900 mb-1">
                    🔥 Setor em crescimento
                  </p>
                  <p className="text-xs text-gray-600">
                    15 novas empresas de IA abriram em SP este mês
                  </p>
                  <Button size="sm" variant="link" className="p-0 h-auto mt-2">
                    Explorar →
                  </Button>
                </div>
                <div className="p-3 bg-white rounded-lg border border-blue-200">
                  <p className="text-sm font-medium text-blue-900 mb-1">
                    💡 Concorrente em movimento
                  </p>
                  <p className="text-xs text-gray-600">
                    Stone Pagamentos aumentou capital em 200%
                  </p>
                  <Button size="sm" variant="link" className="p-0 h-auto mt-2">
                    Analisar →
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href="/dashboard/search">
                  <Search className="w-4 h-4 mr-2" />
                  Buscar Empresa
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href="/dashboard/search?mode=ai">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Buscar com IA
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href="/pricing">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Fazer Upgrade
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ========== COMPONENTS ==========

function StatCard({
  title,
  value,
  subtitle,
  change,
  trend,
  icon,
  color = "blue",
}: {
  title: string;
  value: string;
  subtitle?: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: React.ReactNode;
  color?: "blue" | "green" | "orange" | "purple";
}) {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
            {icon}
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-3xl font-bold">{value}</p>
          {subtitle && (
            <p className="text-sm text-gray-500">{subtitle}</p>
          )}
          {change && (
            <div className="flex items-center gap-1 text-sm">
              {trend === "up" && (
                <>
                  <ArrowUpRight className="w-4 h-4 text-green-600" />
                  <span className="text-green-600 font-medium">{change}</span>
                </>
              )}
              {trend === "down" && (
                <>
                  <ArrowDownRight className="w-4 h-4 text-red-600" />
                  <span className="text-red-600 font-medium">{change}</span>
                </>
              )}
              {trend === "neutral" && (
                <span className="text-gray-600">{change}</span>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function ActivityItem({
  company,
  action,
  description,
  time,
  type,
  trend,
}: {
  company: string;
  action: string;
  description: string;
  time: string;
  type: "capital" | "partner" | "location" | "legal";
  trend?: "up" | "down";
}) {
  const icons = {
    capital: <DollarSign className="w-5 h-5" />,
    partner: <Users className="w-5 h-5" />,
    location: <Building2 className="w-5 h-5" />,
    legal: <Activity className="w-5 h-5" />,
  };

  const colors = {
    capital: "bg-green-50 text-green-600",
    partner: "bg-blue-50 text-blue-600",
    location: "bg-purple-50 text-purple-600",
    legal: "bg-red-50 text-red-600",
  };

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-200">
      <div className={`p-2 rounded-lg ${colors[type]}`}>
        {icons[type]}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <p className="font-semibold text-sm truncate">{company}</p>
          {trend && (
            <span>
              {trend === "up" ? (
                <ArrowUpRight className="w-3 h-3 text-green-600" />
              ) : (
                <ArrowDownRight className="w-3 h-3 text-red-600" />
              )}
            </span>
          )}
        </div>
        <p className="text-sm text-gray-900">{action}</p>
        <p className="text-xs text-gray-500 mt-1">{description}</p>
        <p className="text-xs text-gray-400 mt-2">{time}</p>
      </div>
    </div>
  );
}

function CompanyItem({
  name,
  cnpj,
  location,
  status,
}: {
  name: string;
  cnpj: string;
  location: string;
  status: string;
}) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-200">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm truncate">{name}</p>
        <p className="text-xs text-gray-500">{cnpj}</p>
        <p className="text-xs text-gray-400 mt-1">{location}</p>
      </div>
      <Badge variant="outline" className="text-xs">
        {status}
      </Badge>
    </div>
  );
}
