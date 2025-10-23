import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../utils/api';
import type {
  Conjunction,
  ConjunctionDetail,
  PaginatedResponse,
  FilterParams,
  ManeuverSimulation,
  ManeuverResult,
  ConjunctionHistory,
} from '../types';

export const useConjunctions = (params: FilterParams = {}) => {
  const queryParams = new URLSearchParams();
  if (params.search) queryParams.append('search', params.search);
  if (params.status) queryParams.append('status', params.status);
  if (params.risk_level) queryParams.append('risk_level', params.risk_level);
  if (params.page) queryParams.append('page', params.page.toString());
  if (params.page_size) queryParams.append('page_size', params.page_size.toString());
  if (params.ordering) queryParams.append('ordering', params.ordering);

  const queryString = queryParams.toString();

  return useQuery({
    queryKey: ['conjunctions', params],
    queryFn: () =>
      apiClient<PaginatedResponse<Conjunction>>(
        `/api/conjunctions/${queryString ? `?${queryString}` : ''}`
      ),
    staleTime: 30 * 1000, // 30 seconds
  });
};

export const useConjunction = (id: number) => {
  return useQuery({
    queryKey: ['conjunction', id],
    queryFn: () => apiClient<ConjunctionDetail>(`/api/conjunctions/${id}/`),
    enabled: !!id,
    staleTime: 30 * 1000,
  });
};

export const useConjunctionHistory = (id: number) => {
  return useQuery({
    queryKey: ['conjunction', id, 'history'],
    queryFn: () => apiClient<ConjunctionHistory[]>(`/api/conjunctions/${id}/history/`),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
};

export const useSimulateManeuver = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      conjunctionId,
      data,
    }: {
      conjunctionId: number;
      data: ManeuverSimulation;
    }) => {
      return apiClient<ManeuverResult>(
        `/api/conjunctions/${conjunctionId}/simulate_maneuver/`,
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['conjunction', variables.conjunctionId],
      });
    },
  });
};

export const useDashboardKpis = () => {
  return useQuery({
    queryKey: ['dashboard', 'kpis'],
    queryFn: async () => {
      // Mock KPIs - replace with real endpoint when available
      const conjunctions = await apiClient<PaginatedResponse<Conjunction>>(
        '/api/conjunctions/?page_size=100'
      );
      const satellites = await apiClient<{ count: number }>('/api/satellites/?page_size=1');

      const active = conjunctions.results.filter((c) => c.status === 'ACTIVE').length;
      const highRisk = conjunctions.results.filter(
        (c) => c.risk_level === 'HIGH' || c.risk_level === 'CRITICAL'
      ).length;

      const satellitesAtRisk = new Set(
        conjunctions.results
          .filter((c) => c.status === 'ACTIVE')
          .flatMap((c) => [c.primary_satellite.id, c.secondary_satellite.id])
      ).size;

      const avgMissDistance =
        conjunctions.results.reduce((sum, c) => sum + c.miss_distance, 0) /
        (conjunctions.results.length || 1);

      return {
        total_satellites: satellites.count,
        active_conjunctions: active,
        high_risk_events: highRisk,
        satellites_at_risk: satellitesAtRisk,
        avg_miss_distance: avgMissDistance,
        total_maneuvers: 0, // Mock
      };
    },
    staleTime: 60 * 1000, // 1 minute
  });
};
