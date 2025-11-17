import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Search, Building2, Zap, Shield, TrendingUp, Bell } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            ConectaBR
          </div>
          <div className="flex gap-4">
            <Button asChild variant="ghost">
              <Link href="/login">Entrar</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Começar Grátis</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-32 text-center">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          ChatGPT para Dados Públicos Brasileiros
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Busque, analise e monitore empresas brasileiras com inteligência artificial.
          Dados de CNPJ, CEP, licitações e muito mais.
        </p>
        
        <div className="flex gap-4 justify-center">
          <Button asChild size="lg" className="text-lg">
            <Link href="/register">Começar Grátis</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-lg">
            <Link href="/login">Entrar</Link>
          </Button>
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          50 consultas grátis • Sem cartão de crédito
        </p>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Tudo que você precisa para análise empresarial
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Search className="w-12 h-12 text-blue-600" />}
            title="Busca Inteligente"
            description="Pergunte em linguagem natural. Nossa IA entende e busca para você."
          />
          <FeatureCard
            icon={<Building2 className="w-12 h-12 text-cyan-600" />}
            title="Base Completa"
            description="Dados de +40 milhões de CNPJs atualizados em tempo real."
          />
          <FeatureCard
            icon={<Shield className="w-12 h-12 text-indigo-600" />}
            title="100% Legal"
            description="Apenas dados públicos oficiais. LGPD compliant."
          />
          <FeatureCard
            icon={<TrendingUp className="w-12 h-12 text-green-600" />}
            title="Análise de Risco"
            description="Score proprietário de risco empresarial baseado em IA."
          />
          <FeatureCard
            icon={<Bell className="w-12 h-12 text-orange-600" />}
            title="Alertas Automáticos"
            description="Seja notificado de mudanças nas empresas que você monitora."
          />
          <FeatureCard
            icon={<Zap className="w-12 h-12 text-yellow-600" />}
            title="API Rápida"
            description="Integre com seus sistemas. Respostas em milissegundos."
          />
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="container mx-auto px-4 py-20 bg-muted/50 rounded-lg">
        <h2 className="text-3xl font-bold text-center mb-12">
          Planos para todos os tamanhos
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <PricingCard
            name="Free"
            price="R$ 0"
            features={[
              "50 consultas/mês",
              "Dados básicos de CNPJ",
              "Busca por nome",
              "Suporte por email",
            ]}
          />
          <PricingCard
            name="Pro"
            price="R$ 49"
            features={[
              "500 consultas/mês",
              "Análise de risco",
              "Alertas automáticos",
              "Suporte prioritário",
              "API access",
            ]}
            highlighted
          />
          <PricingCard
            name="Business"
            price="R$ 199"
            features={[
              "5.000 consultas/mês",
              "Tudo do Pro +",
              "Webhooks",
              "Suporte dedicado",
              "SLA 99.9%",
            ]}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Pronto para começar?
        </h2>
        <p className="text-xl text-muted-foreground mb-8">
          Crie sua conta grátis em menos de 1 minuto
        </p>
        <Button asChild size="lg">
          <Link href="/register">Criar Conta Grátis</Link>
        </Button>
      </section>

      {/* Footer */}
      <footer className="border-t mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>© 2024 ConectaBR. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: any) {
  return (
    <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

function PricingCard({ name, price, features, highlighted }: any) {
  return (
    <div className={`p-6 rounded-lg border bg-card ${highlighted ? 'ring-2 ring-primary shadow-lg' : ''}`}>
      <h3 className="text-2xl font-bold mb-2">{name}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-muted-foreground">/mês</span>
      </div>
      <ul className="space-y-3 mb-6">
        {features.map((feature: string, i: number) => (
          <li key={i} className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>
      <Button className="w-full" variant={highlighted ? "default" : "outline"}>
        Começar
      </Button>
    </div>
  );
}
