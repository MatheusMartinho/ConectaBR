"use client";

import { useState } from "react";
import { Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<"simple" | "ai">("simple");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!query.trim()) return;

    if (mode === "ai") {
      router.push(`/dashboard/search?q=${encodeURIComponent(query)}&mode=ai`);
    } else {
      // Check if it's a CNPJ
      const cleanQuery = query.replace(/\D/g, "");
      if (cleanQuery.length === 14) {
        router.push(`/company/${cleanQuery}`);
      } else {
        router.push(`/dashboard/search?q=${encodeURIComponent(query)}`);
      }
    }
  };

  const suggestions = [
    "Empresas de tecnologia em São Paulo",
    "Startups fundadas em 2023",
    "12.345.678/0001-90",
    "Licitações em Campinas",
  ];

  return (
    <div className="w-full">
      <form onSubmit={handleSearch} className="relative">
        <div className="flex items-center gap-2">
          {/* Mode Toggle */}
          <div className="flex rounded-lg border border-gray-300 p-1">
            <button
              type="button"
              onClick={() => setMode("simple")}
              className={cn(
                "px-3 py-1 rounded text-sm font-medium transition-colors",
                mode === "simple"
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:text-gray-900"
              )}
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMode("ai")}
              className={cn(
                "px-3 py-1 rounded text-sm font-medium transition-colors flex items-center gap-1",
                mode === "ai"
                  ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                  : "text-gray-600 hover:text-gray-900"
              )}
            >
              <Sparkles className="w-4 h-4" />
              IA
            </button>
          </div>

          {/* Search Input */}
          <div className="flex-1 relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                mode === "ai"
                  ? "Pergunte qualquer coisa sobre empresas brasileiras..."
                  : "Buscar por CNPJ, nome da empresa, CEP..."
              }
              className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2"
            >
              <Search className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Suggestions */}
        {query.length === 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setQuery(suggestion)}
                className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}
