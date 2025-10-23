import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Satellite,
  AlertTriangle,
  Navigation,
  Settings,
  X,
} from 'lucide-react';
import { useUIStore } from '../store/uiStore';
import { motion } from 'framer-motion';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/satellites', icon: Satellite, label: 'Satélites' },
  { to: '/conjunctions', icon: AlertTriangle, label: 'Conjunções' },
  { to: '/maneuvers', icon: Navigation, label: 'Manobras' },
  { to: '/settings', icon: Settings, label: 'Configurações' },
];

export const Sidebar = () => {
  const { sidebarOpen, setSidebarOpen } = useUIStore();

  if (!sidebarOpen) return null;

  return (
    <>
      {/* Mobile overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={() => setSidebarOpen(false)}
      />

      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        exit={{ x: -280 }}
        className="fixed left-0 top-0 h-screen w-64 bg-dark-800 border-r border-dark-700 z-50 flex flex-col"
      >
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-dark-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
              <Satellite size={20} className="text-white" />
            </div>
            <h1 className="text-lg font-bold">COSMOS</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-gray-200"
            aria-label="Fechar menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? 'bg-primary-600/20 text-primary-400 border border-primary-600/30'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-dark-700'
                }`
              }
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-dark-700">
          <p className="text-xs text-gray-500 text-center">
            COSMOS v1.0.0
            <br />
            Monitoramento de Satélites
          </p>
        </div>
      </motion.aside>
    </>
  );
};
