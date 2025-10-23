import { useState } from 'react';
import { Search, Satellite as SatelliteIcon } from 'lucide-react';
import { useSatellites } from '../../api/satellites';
import { TableSkeleton } from '../../components/LoadingSkeleton';
import { Badge } from '../../components/Badge';
import { formatDate } from '../../utils/format';
import type { Satellite } from '../../types';

export const SatellitesPage = () => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useSatellites({
    search,
    page,
    page_size: 20,
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Satélites</h1>
        <p className="text-gray-400">Catálogo completo de satélites monitorados</p>
      </div>

      {/* Search */}
      <div className="card p-4">
        <div className="flex items-center gap-2">
          <Search size={20} className="text-gray-500" />
          <input
            type="text"
            placeholder="Buscar por nome, NORAD ID..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="bg-transparent border-none outline-none text-gray-200 placeholder-gray-500 w-full"
          />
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
                    <th className="table-cell text-left font-semibold">Nome</th>
                    <th className="table-cell text-left font-semibold">NORAD ID</th>
                    <th className="table-cell text-left font-semibold">Tipo</th>
                    <th className="table-cell text-left font-semibold">País</th>
                    <th className="table-cell text-left font-semibold">Status</th>
                    <th className="table-cell text-left font-semibold">Atualizado</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.results.map((satellite: Satellite) => (
                    <tr
                      key={satellite.id}
                      className="border-t border-dark-700 hover:bg-dark-700/50 transition-colors"
                    >
                      <td className="table-cell font-medium">{satellite.name}</td>
                      <td className="table-cell text-gray-400">{satellite.norad_id}</td>
                      <td className="table-cell">
                        <Badge size="sm">{satellite.object_type}</Badge>
                      </td>
                      <td className="table-cell text-gray-400">{satellite.country || '-'}</td>
                      <td className="table-cell">
                        <Badge variant={satellite.is_active ? 'success' : 'default'} size="sm">
                          {satellite.is_active ? 'Ativo' : 'Inativo'}
                        </Badge>
                      </td>
                      <td className="table-cell text-gray-400">
                        {formatDate(satellite.last_updated)}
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
                Mostrando {data.results.length} de {data.count} satélites
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={!data.previous}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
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

      {!isLoading && data?.results.length === 0 && (
        <div className="card p-12 text-center">
          <SatelliteIcon className="mx-auto mb-4 text-gray-600" size={48} />
          <p className="text-gray-400">Nenhum satélite encontrado</p>
        </div>
      )}
    </div>
  );
};
