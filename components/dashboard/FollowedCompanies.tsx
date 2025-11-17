"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, ExternalLink } from "lucide-react";
import Link from "next/link";

export function FollowedCompanies() {
  // TODO: Fetch real followed companies
  const companies = [
    {
      cnpj: "00000000000191",
      name: "Banco do Brasil S.A.",
      city: "Brasília",
      uf: "DF",
    },
    {
      cnpj: "33000167000101",
      name: "Petrobras",
      city: "Rio de Janeiro",
      uf: "RJ",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Empresas Seguidas</CardTitle>
        <CardDescription>
          Acompanhe mudanças em tempo real
        </CardDescription>
      </CardHeader>
      <CardContent>
        {companies.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Building2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Você ainda não segue nenhuma empresa</p>
            <Button size="sm" className="mt-3">
              Buscar Empresas
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {companies.map((company) => (
              <Link
                key={company.cnpj}
                href={`/company/${company.cnpj}`}
                className="block p-3 rounded-lg border hover:border-blue-500 hover:bg-blue-50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{company.name}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {company.city}, {company.uf}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
