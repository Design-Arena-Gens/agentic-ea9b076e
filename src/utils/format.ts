export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
};

export const formatDistance = (distance: number): string => {
  if (distance < 1) {
    return `${(distance * 1000).toFixed(2)} m`;
  }
  return `${distance.toFixed(2)} km`;
};

export const formatProbability = (probability: number): string => {
  if (probability < 0.0001) {
    return probability.toExponential(2);
  }
  return (probability * 100).toFixed(4) + '%';
};

export const formatVelocity = (velocity: number): string => {
  return `${velocity.toFixed(2)} km/s`;
};

export const getRiskColor = (riskLevel: string): string => {
  const colors: Record<string, string> = {
    LOW: 'text-success',
    MEDIUM: 'text-warning',
    HIGH: 'text-orange-500',
    CRITICAL: 'text-danger',
  };
  return colors[riskLevel] || 'text-gray-400';
};

export const getRiskBgColor = (riskLevel: string): string => {
  const colors: Record<string, string> = {
    LOW: 'bg-success/10 text-success',
    MEDIUM: 'bg-warning/10 text-warning',
    HIGH: 'bg-orange-500/10 text-orange-500',
    CRITICAL: 'bg-danger/10 text-danger',
  };
  return colors[riskLevel] || 'bg-gray-500/10 text-gray-400';
};

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    ACTIVE: 'bg-blue-500/10 text-blue-400',
    MONITORED: 'bg-warning/10 text-warning',
    RESOLVED: 'bg-success/10 text-success',
    FALSE_ALARM: 'bg-gray-500/10 text-gray-400',
  };
  return colors[status] || 'bg-gray-500/10 text-gray-400';
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};
