import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, TrendingUp, AlertCircle, Activity, Copy } from 'lucide-react';
import { useConjunction, useConjunctionHistory } from '../../api/conjunctions';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { Badge } from '../../components/Badge';
import { useState } from 'react';
import { formatDate, formatDistance, formatProbability, getRiskBgColor } from '../../utils/format';
import { SimulateManeuverModal } from './SimulateManeuverModal';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const ConjunctionDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: conjunction, isLoading } = useConjunction(Number(id));
  const { data: history } = useConjunctionHistory(Number(id));
  const [showSimulation, setShowSimulation] = useState(false);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton count={3} />
      </div>
    );
  }

  if (!conjunction) {
    return (
      <div className="card p-12 text-center">
        <p className="text-gray-400">Conjunção não encontrada</p>
      </div>
    );
  }

  const copyTle = (tle: { line1: string; line2: string }) => {
    navigator.clipboard.writeText(`${tle.line1}\n${tle.line2}`);
  };

  const chartData = history?.map((h) => ({
    timestamp: new Date(h.timestamp).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    distance: h.miss_distance,
    poc: h.probability_of_collision * 10000, // Scale for visibility
  })) || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link to="/conjunctions" className="flex items-center gap-2 text-gray-400 hover:text-gray-200 mb-4 transition-colors">
          <ArrowLeft size={20} />
          Voltar
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Detalhes da Conjunção</h1>
            <p className="text-gray-400">ID: {conjunction.id}</p>
          </div>
          <button onClick={() => setShowSimulation(true)} className="btn-primary">
            Simular Manobra
          </button>
        </div>
      </div>

      {/* Main info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4">Informações Gerais</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Satélite Primário</p>
              <p className="font-medium text-lg">{conjunction.primary_satellite.name}</p>
              <p className="text-sm text-gray-400">NORAD: {conjunction.primary_satellite.norad_id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Satélite Secundário</p>
              <p className="font-medium text-lg">{conjunction.secondary_satellite.name}</p>
              <p className="text-sm text-gray-400">NORAD: {conjunction.secondary_satellite.norad_id}</p>
            </div>
            <div className="pt-4 border-t border-dark-700 grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-400 mb-1">Status</p>
                <Badge>{conjunction.status}</Badge>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Nível de Risco</p>
                <span className={`inline-flex px-2 py-1 rounded-full text-sm font-medium ${getRiskBgColor(conjunction.risk_level)}`}>
                  {conjunction.risk_level}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4">Métricas</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Calendar className="text-gray-500 mt-1" size={20} />
              <div>
                <p className="text-sm text-gray-400">Tempo de Aproximação Máxima (TCA)</p>
                <p className="font-medium text-lg">{formatDate(conjunction.tca)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <TrendingUp className="text-gray-500 mt-1" size={20} />
              <div>
                <p className="text-sm text-gray-400">Distância de Perda (Miss Distance)</p>
                <p className="font-medium text-lg">{formatDistance(conjunction.miss_distance)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertCircle className="text-gray-500 mt-1" size={20} />
              <div>
                <p className="text-sm text-gray-400">Probabilidade de Colisão (PoC)</p>
                <p className="font-medium text-lg">{formatProbability(conjunction.probability_of_collision)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Activity className="text-gray-500 mt-1" size={20} />
              <div>
                <p className="text-sm text-gray-400">Velocidade Relativa</p>
                <p className="font-medium text-lg">{conjunction.relative_velocity.toFixed(2)} km/s</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TLEs */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">TLEs (Two-Line Elements)</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-dark-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-400">{conjunction.primary_satellite.name}</p>
              {conjunction.tle_primary && (
                <button
                  onClick={() => conjunction.tle_primary && copyTle(conjunction.tle_primary)}
                  className="text-gray-400 hover:text-gray-200"
                  title="Copiar TLE"
                >
                  <Copy size={16} />
                </button>
              )}
            </div>
            {conjunction.tle_primary ? (
              <div className="font-mono text-xs text-gray-300 space-y-1 overflow-x-auto">
                <div className="truncate">{conjunction.tle_primary.line1}</div>
                <div className="truncate">{conjunction.tle_primary.line2}</div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">TLE não disponível</p>
            )}
          </div>
          <div className="bg-dark-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-400">{conjunction.secondary_satellite.name}</p>
              {conjunction.tle_secondary && (
                <button
                  onClick={() => conjunction.tle_secondary && copyTle(conjunction.tle_secondary)}
                  className="text-gray-400 hover:text-gray-200"
                  title="Copiar TLE"
                >
                  <Copy size={16} />
                </button>
              )}
            </div>
            {conjunction.tle_secondary ? (
              <div className="font-mono text-xs text-gray-300 space-y-1 overflow-x-auto">
                <div className="truncate">{conjunction.tle_secondary.line1}</div>
                <div className="truncate">{conjunction.tle_secondary.line2}</div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">TLE não disponível</p>
            )}
          </div>
        </div>
      </div>

      {/* History chart */}
      {history && history.length > 0 && (
        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4">Histórico de Evolução</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="timestamp" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#f3f4f6' }}
              />
              <Line type="monotone" dataKey="distance" stroke="#0059e6" name="Distância (km)" strokeWidth={2} />
              <Line type="monotone" dataKey="poc" stroke="#ef4444" name="PoC (x10000)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Notes */}
      {conjunction.notes && (
        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4">Observações</h2>
          <p className="text-gray-300">{conjunction.notes}</p>
        </div>
      )}

      {/* Modals */}
      <SimulateManeuverModal
        isOpen={showSimulation}
        onClose={() => setShowSimulation(false)}
        conjunctionId={conjunction.id}
      />
    </div>
  );
};
