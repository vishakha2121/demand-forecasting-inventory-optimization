import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from './store/index.jsx';
import Dashboard from './pages/Dashboard.jsx';
import DemandForecast from './pages/DemandForecast.jsx';
import InventoryOptimization from './pages/InventoryOptimization.jsx';
import CostSimulation from './pages/CostSimulation.jsx';
import MultiStoreAnalytics from './pages/MultiStoreAnalytics.jsx';
import AIInsights from './pages/AIInsights.jsx';
import Settings from './pages/Settings.jsx';
import Reports from './pages/Reports.jsx';
import './assets/styles/globals.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/forecast" element={<DemandForecast />} />
          <Route path="/inventory" element={<InventoryOptimization />} />
          <Route path="/simulation" element={<CostSimulation />} />
          <Route path="/analytics" element={<MultiStoreAnalytics />} />
          <Route path="/insights" element={<AIInsights />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;