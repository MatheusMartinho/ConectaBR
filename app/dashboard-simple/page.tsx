"use client";

import { useSession } from "next-auth/react";

export default function SimpleDashboard() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div className="p-8">Carregando sessão...</div>;
  }

  if (!session) {
    return <div className="p-8">Não autenticado. <a href="/login" className="text-blue-600">Fazer login</a></div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">🎉 DASHBOARD FUNCIONANDO!</h1>
      <div className="space-y-2">
        <p><strong>Nome:</strong> {session.user?.name}</p>
        <p><strong>Email:</strong> {session.user?.email}</p>
      </div>
    </div>
  );
}
