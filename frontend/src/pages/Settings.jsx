import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import toast from 'react-hot-toast';

const Settings = () => {
  const [settings, setSettings] = useState({
    companyName: 'DemandForecast Inc.',
    email: 'admin@demandforecast.com',
    timezone: 'Asia/Kolkata',
    forecastHorizon: 30,
    lowStockThreshold: 20,
  });

  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-500 mt-1">Configure your application preferences</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
          <Input
            label="Company Name"
            value={settings.companyName}
            onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
          />
          <Input
            label="Admin Email"
            type="email"
            value={settings.email}
            onChange={(e) => setSettings({ ...settings, email: e.target.value })}
          />
          <Select
            label="Timezone"
            options={[
              { value: 'Asia/Kolkata', label: 'IST (India)' },
              { value: 'America/New_York', label: 'EST (USA)' },
              { value: 'Europe/London', label: 'GMT (UK)' },
            ]}
            value={settings.timezone}
            onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Forecast Horizon (Days)</label>
            <input
              type="range"
              min="7"
              max="90"
              step="7"
              value={settings.forecastHorizon}
              onChange={(e) => setSettings({ ...settings, forecastHorizon: parseInt(e.target.value) })}
              className="w-full"
            />
            <div className="text-sm text-gray-500 mt-1">{settings.forecastHorizon} days</div>
          </div>
          <Input
            label="Low Stock Threshold (units)"
            type="number"
            value={settings.lowStockThreshold}
            onChange={(e) => setSettings({ ...settings, lowStockThreshold: parseInt(e.target.value) })}
          />
          <Button onClick={handleSave} className="w-full">Save Settings</Button>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;