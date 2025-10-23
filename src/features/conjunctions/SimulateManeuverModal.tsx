import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '../../components/Modal';
import { useSimulateManeuver } from '../../api/conjunctions';
import { useUIStore } from '../../store/uiStore';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import type { ManeuverResult } from '../../types';
import { formatDistance, formatProbability } from '../../utils/format';

const maneuverSchema = z.object({
  delta_v: z.number().min(0.001).max(100),
  burn_time: z.number().min(1).max(3600),
  fuel_cost: z.number().min(0).max(1000),
  maneuver_type: z.enum(['RADIAL', 'TANGENTIAL', 'NORMAL']),
});

type ManeuverForm = z.infer<typeof maneuverSchema>;

interface SimulateManeuverModalProps {
  isOpen: boolean;
  onClose: () => void;
  conjunctionId: number;
}

export const SimulateManeuverModal = ({
  isOpen,
  onClose,
  conjunctionId,
}: SimulateManeuverModalProps) => {
  const [result, setResult] = useState<ManeuverResult | null>(null);
  const simulateManeuver = useSimulateManeuver();
  const addToast = useUIStore((state) => state.addToast);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ManeuverForm>({
    resolver: zodResolver(maneuverSchema),
    defaultValues: {
      delta_v: 0.5,
      burn_time: 60,
      fuel_cost: 10,
      maneuver_type: 'RADIAL',
    },
  });

  const onSubmit = async (data: ManeuverForm) => {
    try {
      const res = await simulateManeuver.mutateAsync({
        conjunctionId,
        data,
      });
      setResult(res);
      addToast({
        type: 'success',
        message: 'Simulação concluída com sucesso!',
      });
    } catch (error) {
      addToast({
        type: 'error',
        message: 'Erro ao simular manobra',
      });
    }
  };

  const handleClose = () => {
    reset();
    setResult(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Simular Manobra" size="lg">
      {!result ? (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Delta-V */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Delta-V (km/s)
              <span className="text-danger ml-1">*</span>
            </label>
            <input
              type="number"
              step="0.001"
              {...register('delta_v', { valueAsNumber: true })}
              className="input"
            />
            {errors.delta_v && (
              <p className="text-danger text-sm mt-1">{errors.delta_v.message}</p>
            )}
          </div>

          {/* Burn Time */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Tempo de Queima (segundos)
              <span className="text-danger ml-1">*</span>
            </label>
            <input
              type="number"
              {...register('burn_time', { valueAsNumber: true })}
              className="input"
            />
            {errors.burn_time && (
              <p className="text-danger text-sm mt-1">{errors.burn_time.message}</p>
            )}
          </div>

          {/* Fuel Cost */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Custo de Combustível (kg)
              <span className="text-danger ml-1">*</span>
            </label>
            <input
              type="number"
              step="0.1"
              {...register('fuel_cost', { valueAsNumber: true })}
              className="input"
            />
            {errors.fuel_cost && (
              <p className="text-danger text-sm mt-1">{errors.fuel_cost.message}</p>
            )}
          </div>

          {/* Maneuver Type */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Tipo de Manobra
              <span className="text-danger ml-1">*</span>
            </label>
            <select {...register('maneuver_type')} className="input">
              <option value="RADIAL">Radial</option>
              <option value="TANGENTIAL">Tangencial</option>
              <option value="NORMAL">Normal</option>
            </select>
            {errors.maneuver_type && (
              <p className="text-danger text-sm mt-1">{errors.maneuver_type.message}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={simulateManeuver.isPending}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {simulateManeuver.isPending && <Loader2 className="animate-spin" size={18} />}
              Simular
            </button>
            <button type="button" onClick={handleClose} className="btn-secondary">
              Cancelar
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-6">
          {/* Success indicator */}
          <div className={`flex items-center gap-3 p-4 rounded-lg ${result.success ? 'bg-success/10' : 'bg-danger/10'}`}>
            {result.success ? (
              <CheckCircle className="text-success" size={24} />
            ) : (
              <AlertCircle className="text-danger" size={24} />
            )}
            <div>
              <p className="font-semibold">
                {result.success ? 'Simulação bem-sucedida' : 'Manobra não recomendada'}
              </p>
              <p className="text-sm text-gray-400">{result.recommendation}</p>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-2 gap-4">
            <div className="card p-4">
              <p className="text-sm text-gray-400 mb-1">Nova Distância</p>
              <p className="text-2xl font-bold">{formatDistance(result.new_miss_distance)}</p>
            </div>
            <div className="card p-4">
              <p className="text-sm text-gray-400 mb-1">Nova PoC</p>
              <p className="text-2xl font-bold">{formatProbability(result.new_poc)}</p>
            </div>
            <div className="card p-4">
              <p className="text-sm text-gray-400 mb-1">Delta-V Necessário</p>
              <p className="text-2xl font-bold">{result.delta_v_required.toFixed(3)} km/s</p>
            </div>
            <div className="card p-4">
              <p className="text-sm text-gray-400 mb-1">Combustível</p>
              <p className="text-2xl font-bold">{result.fuel_consumed.toFixed(1)} kg</p>
            </div>
          </div>

          <div className="card p-4 bg-dark-700">
            <p className="text-sm text-gray-400 mb-1">Custo Estimado</p>
            <p className="text-3xl font-bold text-warning">
              ${result.estimated_cost.toLocaleString('pt-BR')}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button onClick={handleClose} className="btn-primary flex-1">
              Concluir
            </button>
            <button
              onClick={() => setResult(null)}
              className="btn-secondary"
            >
              Nova Simulação
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};
