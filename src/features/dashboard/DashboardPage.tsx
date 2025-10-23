import { Satellite, AlertTriangle, Activity, TrendingUp } from 'lucide-react';
import { KpiCard } from '../../components/KpiCard';
import { useDashboardKpis, useConjunctions } from '../../api/conjunctions';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { ConjunctionCard } from './ConjunctionCard';
import { formatDistance } from '../../utils/format';
import { useWebSocket } from '../../hooks/useWebSocket';

export const DashboardPage = () => {
  const { data: kpis, isLoading: loadingKpis } = useDashboardKpis();
  const { data: conjunctions, isLoading: loadingConjunctions } = useConjunctions({
    page_size: 5,
    ordering: '-probability_of_collision',
  });

  // Connect to WebSocket for real-time updates
  useWebSocket({
    path: '/ws/conjunctions/',
  });

  if (loadingKpis) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <KpiCard
              key={i}
              title="Carregando..."
              value="--"
              icon={Activity}
              loading={true}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">
          Visão geral do monitoramento de satélites e eventos de conjunção
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Satélites Monitorados"
          value={kpis?.total_satellites || 0}
          icon={Satellite}
          color="text-blue-400"
        />
        <KpiCard
          title="Conjunções Ativas"
          value={kpis?.active_conjunctions || 0}
          icon={AlertTriangle}
          color="text-warning"
        />
        <KpiCard
          title="Eventos Críticos"
          value={kpis?.high_risk_events || 0}
          icon={Activity}
          color="text-danger"
        />
        <KpiCard
          title="Distância Média"
          value={formatDistance(kpis?.avg_miss_distance || 0)}
          icon={TrendingUp}
          color="text-success"
        />
      </div>

      {/* Recent conjunctions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Conjunções Recentes</h2>
          <a
            href="/conjunctions"
            className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
          >
            Ver todas →
          </a>
        </div>

        {loadingConjunctions ? (
          <LoadingSkeleton count={3} />
        ) : conjunctions?.results && conjunctions.results.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {conjunctions.results.map((conjunction) => (
              <ConjunctionCard key={conjunction.id} conjunction={conjunction} />
            ))}
          </div>
        ) : (
          <div className="card p-12 text-center">
            <AlertTriangle className="mx-auto mb-4 text-gray-600" size={48} />
            <p className="text-gray-400">Nenhuma conjunção encontrada</p>
          </div>
        )}
      </div>
    </div>
  );
};
