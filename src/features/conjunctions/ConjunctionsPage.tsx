import { useState } from 'react';
import { Search, Download } from 'lucide-react';
import { useConjunctions } from '../../api/conjunctions';
import { TableSkeleton } from '../../components/LoadingSkeleton';
import { formatDate, formatDistance, formatProbability, getRiskBgColor, getStatusColor } from '../../utils/format';
import { Link } from 'react-router-dom';

export const ConjunctionsPage = () => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [riskLevel, setRiskLevel] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useConjunctions({
    search,
    status: status || undefined,
    risk_level: riskLevel || undefined,
    page,
    page_size: 20,
    ordering: '-tca',
  });

  const exportToCsv = () => {
    if (!data?.results) return;

    const headers = ['ID', 'Satélite Primário', 'Satélite Secundário', 'TCA', 'Distância (km)', 'PoC', 'Nível de Risco', 'Status'];
    const rows = data.results.map(c => [
      c.id,
      c.primary_satellite.name,
      c.secondary_satellite.name,
      c.tca,
      c.miss_distance,
      c.probability_of_collision,
      c.risk_level,
      c.status,
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `conjunctions-${new Date().toISOString()}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Conjunções</h1>
          <p className="text-gray-400">Monitoramento completo de eventos de conjunção</p>
        </div>
        <button onClick={exportToCsv} className="btn-secondary flex items-center gap-2">
          <Download size={18} />
          Exportar CSV
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 flex items-center gap-2 bg-dark-700 rounded-lg px-3 py-2">
            <Search size={20} className="text-gray-500" />
            <input
              type="text"
              placeholder="Buscar por nome de satélite..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="bg-transparent border-none outline-none text-gray-200 placeholder-gray-500 w-full"
            />
          </div>

          {/* Status filter */}
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="input min-w-[150px]"
          >
            <option value="">Todos os status</option>
            <option value="ACTIVE">Ativo</option>
            <option value="MONITORED">Monitorado</option>
            <option value="RESOLVED">Resolvido</option>
            <option value="FALSE_ALARM">Falso alarme</option>
          </select>

          {/* Risk filter */}
          <select
            value={riskLevel}
            onChange={(e) => {
              setRiskLevel(e.target.value);
              setPage(1);
            }}
            className="input min-w-[150px]"
          >
            <option value="">Todos os níveis</option>
            <option value="LOW">Baixo</option>
            <option value="MEDIUM">Médio</option>
            <option value="HIGH">Alto</option>
            <option value="CRITICAL">Crítico</option>
          </select>
        </div>
      </div>

      {/* Table */}
      {isLoading ? (
        <TableSkeleton />
      ) : (
        <>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-dark-700">
                  <tr>
                    <th className="table-cell text-left font-semibold">Satélites</th>
                    <th className="table-cell text-left font-semibold">TCA</th>
                    <th className="table-cell text-left font-semibold">Distância</th>
                    <th className="table-cell text-left font-semibold">PoC</th>
                    <th className="table-cell text-left font-semibold">Risco</th>
                    <th className="table-cell text-left font-semibold">Status</th>
                    <th className="table-cell text-left font-semibold">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.results.map((conjunction) => (
                    <tr
                      key={conjunction.id}
                      className="border-t border-dark-700 hover:bg-dark-700/50 transition-colors"
                    >
                      <td className="table-cell">
                        <div>
                          <p className="font-medium">{conjunction.primary_satellite.name}</p>
                          <p className="text-sm text-gray-400">vs. {conjunction.secondary_satellite.name}</p>
                        </div>
                      </td>
                      <td className="table-cell text-gray-400">{formatDate(conjunction.tca)}</td>
                      <td className="table-cell font-mono">{formatDistance(conjunction.miss_distance)}</td>
                      <td className="table-cell font-mono">{formatProbability(conjunction.probability_of_collision)}</td>
                      <td className="table-cell">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getRiskBgColor(conjunction.risk_level)}`}>
                          {conjunction.risk_level}
                        </span>
                      </td>
                      <td className="table-cell">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs ${getStatusColor(conjunction.status)}`}>
                          {conjunction.status}
                        </span>
                      </td>
                      <td className="table-cell">
                        <Link
                          to={`/conjunctions/${conjunction.id}`}
                          className="text-primary-400 hover:text-primary-300 text-sm font-medium"
                        >
                          Detalhes →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          {data && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">
                Mostrando {data.results.length} de {data.count} conjunções
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={!data.previous}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
                <span className="flex items-center px-4 text-sm text-gray-400">
                  Página {page}
                </span>
                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={!data.next}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Próxima
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
