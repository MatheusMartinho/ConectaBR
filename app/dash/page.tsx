export default function DashPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">🎉 Dashboard Funcionando!</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Empresas Seguidas</h3>
            <p className="text-3xl font-bold text-blue-600">0</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Consultas Restantes</h3>
            <p className="text-3xl font-bold text-green-600">50</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Alertas</h3>
            <p className="text-3xl font-bold text-orange-600">0</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Buscar Empresa</h2>
          <input
            type="text"
            placeholder="Digite o CNPJ ou nome da empresa..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
