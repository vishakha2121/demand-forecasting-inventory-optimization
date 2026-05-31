import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiTrendingUp, FiPackage, FiCpu, FiBarChart2, FiSettings, FiMessageSquare } from 'react-icons/fi';

const menuItems = [
  { path: '/', icon: FiHome, label: 'Dashboard' },
  { path: '/forecast', icon: FiTrendingUp, label: 'Demand Forecast' },
  { path: '/inventory', icon: FiPackage, label: 'Inventory Optimization' },
  { path: '/simulation', icon: FiCpu, label: 'Cost Simulation' },
  { path: '/analytics', icon: FiBarChart2, label: 'Multi-Store Analytics' },
  { path: '/insights', icon: FiMessageSquare, label: 'AI Insights' },
  { path: '/settings', icon: FiSettings, label: 'Settings' },
];

const Sidebar = ({ isOpen }) => {
  return (
    <aside className={`fixed left-0 top-0 h-full bg-gray-900 text-white transition-all duration-300 z-20 ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className="p-4 border-b border-gray-800">
        {isOpen ? (
          <h1 className="text-xl font-bold gradient-text">DemandForecast</h1>
        ) : (
          <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg mx-auto" />
        )}
      </div>
      
      <nav className="mt-8">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 transition-colors ${isActive ? 'bg-primary-600' : 'hover:bg-gray-800'}`
            }
          >
            <item.icon className="w-5 h-5" />
            {isOpen && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;