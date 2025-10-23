export interface User {
  id: number;
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface Satellite {
  id: number;
  norad_id: string;
  name: string;
  international_designator?: string;
  object_type: 'PAYLOAD' | 'ROCKET_BODY' | 'DEBRIS' | 'UNKNOWN';
  country?: string;
  launch_date?: string;
  orbit_type?: string;
  apogee?: number;
  perigee?: number;
  inclination?: number;
  period?: number;
  is_active: boolean;
  last_updated: string;
  created_at: string;
}

export interface Conjunction {
  id: number;
  primary_satellite: Satellite;
  secondary_satellite: Satellite;
  tca: string; // time of closest approach
  miss_distance: number;
  probability_of_collision: number;
  relative_velocity: number;
  status: 'ACTIVE' | 'MONITORED' | 'RESOLVED' | 'FALSE_ALARM';
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  created_at: string;
  updated_at: string;
  notes?: string;
}

export interface ConjunctionDetail extends Conjunction {
  tle_primary?: TLE;
  tle_secondary?: TLE;
  history?: ConjunctionHistory[];
}

export interface TLE {
  id: number;
  satellite: number;
  line1: string;
  line2: string;
  epoch: string;
  created_at: string;
}

export interface ConjunctionHistory {
  id: number;
  conjunction: number;
  timestamp: string;
  miss_distance: number;
  probability_of_collision: number;
  status: string;
  notes?: string;
}

export interface ManeuverSimulation {
  delta_v: number;
  burn_time: number;
  fuel_cost: number;
  maneuver_type: 'RADIAL' | 'TANGENTIAL' | 'NORMAL';
}

export interface ManeuverResult {
  success: boolean;
  new_miss_distance: number;
  new_poc: number;
  delta_v_required: number;
  fuel_consumed: number;
  estimated_cost: number;
  recommendation: string;
}

export interface DashboardKpis {
  total_satellites: number;
  active_conjunctions: number;
  high_risk_events: number;
  satellites_at_risk: number;
  avg_miss_distance: number;
  total_maneuvers: number;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface WSConjunctionMessage {
  type: 'new_conjunction' | 'updated_conjunction' | 'deleted_conjunction';
  data: Conjunction;
}

export interface FilterParams {
  search?: string;
  status?: string;
  risk_level?: string;
  page?: number;
  page_size?: number;
  ordering?: string;
}
