import { Navigation } from 'lucide-react';

export const ManeuversPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Manobras</h1>
        <p className="text-gray-400">Histórico e planejamento de manobras</p>
      </div>

      <div className="card p-12 text-center">
        <Navigation className="mx-auto mb-4 text-gray-600" size={48} />
        <h2 className="text-xl font-semibold mb-2">Em Desenvolvimento</h2>
        <p className="text-gray-400">
          Esta funcionalidade estará disponível em breve.
          <br />
          Você pode simular manobras através da página de detalhes de conjunção.
        </p>
      </div>
    </div>
  );
};
