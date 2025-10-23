import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../utils/api';
import type { Satellite, PaginatedResponse, FilterParams } from '../types';

export const useSatellites = (params: FilterParams = {}) => {
  const queryParams = new URLSearchParams();
  if (params.search) queryParams.append('search', params.search);
  if (params.page) queryParams.append('page', params.page.toString());
  if (params.page_size) queryParams.append('page_size', params.page_size.toString());
  if (params.ordering) queryParams.append('ordering', params.ordering);

  const queryString = queryParams.toString();

  return useQuery({
    queryKey: ['satellites', params],
    queryFn: () =>
      apiClient<PaginatedResponse<Satellite>>(
        `/api/satellites/${queryString ? `?${queryString}` : ''}`
      ),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useSatellite = (id: number) => {
  return useQuery({
    queryKey: ['satellite', id],
    queryFn: () => apiClient<Satellite>(`/api/satellites/${id}/`),
    enabled: !!id,
    staleTime: 2 * 60 * 1000,
  });
};
