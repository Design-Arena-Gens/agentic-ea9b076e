import { Link } from 'react-router-dom';
import { Calendar, TrendingUp, AlertCircle } from 'lucide-react';
import { Badge } from '../../components/Badge';
import type { Conjunction } from '../../types';
import {
  formatDate,
  formatDistance,
  formatProbability,
  getStatusColor,
} from '../../utils/format';
import { motion } from 'framer-motion';

interface ConjunctionCardProps {
  conjunction: Conjunction;
}

export const ConjunctionCard = ({ conjunction }: ConjunctionCardProps) => {
  const riskVariant =
    conjunction.risk_level === 'CRITICAL'
      ? 'danger'
      : conjunction.risk_level === 'HIGH'
      ? 'warning'
      : conjunction.risk_level === 'MEDIUM'
      ? 'info'
      : 'default';

  return (
    <Link to={`/conjunctions/${conjunction.id}`}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="card p-4 hover:shadow-xl transition-all cursor-pointer"
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-100 mb-1 truncate">
              {conjunction.primary_satellite.name}
            </h3>
            <p className="text-sm text-gray-400 truncate">vs. {conjunction.secondary_satellite.name}</p>
          </div>
          <Badge variant={riskVariant} size="sm">
            {conjunction.risk_level}
          </Badge>
        </div>

        {/* Metrics */}
        <div className="space-y-2 mb-3">
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp size={16} className="text-gray-500" />
            <span className="text-gray-400">Distância:</span>
            <span className="font-medium">{formatDistance(conjunction.miss_distance)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <AlertCircle size={16} className="text-gray-500" />
            <span className="text-gray-400">PoC:</span>
            <span className="font-medium">{formatProbability(conjunction.probability_of_collision)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar size={16} className="text-gray-500" />
            <span className="text-gray-400">TCA:</span>
            <span className="font-medium">{formatDate(conjunction.tca)}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-dark-700">
          <span className={`inline-flex items-center text-xs px-2 py-1 rounded-full ${getStatusColor(conjunction.status)}`}>
            {conjunction.status}
          </span>
        </div>
      </motion.div>
    </Link>
  );
};
