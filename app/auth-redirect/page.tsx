"use client";

import { useEffect } from "react";

export default function AuthRedirectPage() {
  useEffect(() => {
    // Força redirect imediato para o dashboard com autenticação
    window.location.href = "/dashboard";
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Redirecionando para o dashboard...</p>
      </div>
    </div>
  );
}
