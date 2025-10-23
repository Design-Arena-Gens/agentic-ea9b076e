import { Settings } from 'lucide-react';

export const SettingsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Configurações</h1>
        <p className="text-gray-400">Preferências e integrações</p>
      </div>

      <div className="card p-12 text-center">
        <Settings className="mx-auto mb-4 text-gray-600" size={48} />
        <h2 className="text-xl font-semibold mb-2">Em Desenvolvimento</h2>
        <p className="text-gray-400">
          Configurações de perfil, notificações e integrações estarão disponíveis em breve.
        </p>
      </div>
    </div>
  );
};
