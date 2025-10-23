import { useEffect, useRef, useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { createWebSocket } from '../utils/api';
import { useUIStore } from '../store/uiStore';
import type { WSConjunctionMessage } from '../types';

interface UseWebSocketOptions {
  path: string;
  onMessage?: (data: WSConjunctionMessage) => void;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
}

export const useWebSocket = ({
  path,
  onMessage,
  reconnectInterval = 3000,
  maxReconnectAttempts = 5,
}: UseWebSocketOptions) => {
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [isConnected, setIsConnected] = useState(false);

  const queryClient = useQueryClient();
  const addToast = useUIStore((state) => state.addToast);

  const connect = useCallback(() => {
    try {
      const ws = createWebSocket(path);

      ws.onopen = () => {
        console.log('WebSocket connected');
        setIsConnected(true);
        reconnectAttemptsRef.current = 0;
        addToast({
          type: 'success',
          message: 'Conexão em tempo real estabelecida',
          duration: 3000,
        });
      };

      ws.onmessage = (event) => {
        try {
          const message: WSConjunctionMessage = JSON.parse(event.data);

          if (onMessage) {
            onMessage(message);
          }

          // Invalidate relevant queries
          queryClient.invalidateQueries({ queryKey: ['conjunctions'] });
          queryClient.invalidateQueries({ queryKey: ['dashboard'] });

          if (message.type === 'new_conjunction' && message.data.risk_level === 'CRITICAL') {
            addToast({
              type: 'error',
              message: `Nova conjunção crítica detectada! ${message.data.primary_satellite.name} vs ${message.data.secondary_satellite.name}`,
              duration: 10000,
            });
          }
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
      };

      ws.onclose = () => {
        console.log('WebSocket disconnected');
        setIsConnected(false);

        // Attempt reconnection
        if (reconnectAttemptsRef.current < maxReconnectAttempts) {
          reconnectAttemptsRef.current++;
          console.log(
            `Reconnecting... Attempt ${reconnectAttemptsRef.current}/${maxReconnectAttempts}`
          );

          reconnectTimeoutRef.current = setTimeout(() => {
            connect();
          }, reconnectInterval);
        } else {
          addToast({
            type: 'error',
            message: 'Falha na conexão em tempo real. Atualizações automáticas desabilitadas.',
            duration: 8000,
          });
        }
      };

      wsRef.current = ws;
    } catch (error) {
      console.error('Failed to create WebSocket:', error);
      setIsConnected(false);
    }
  }, [path, onMessage, queryClient, addToast, reconnectInterval, maxReconnectAttempts]);

  useEffect(() => {
    connect();

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [connect]);

  const disconnect = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
  }, []);

  return { isConnected, disconnect };
};
