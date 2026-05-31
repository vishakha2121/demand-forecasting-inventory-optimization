import React, { useState } from 'react';
import Select from '../common/Select';

const MultiStoreView = ({ stores, inventoryData }) => {
  const [selectedStore, setSelectedStore] = useState('all');

  const storeOptions = [
    { value: 'all', label: 'All Stores' },
    ...(stores || []).map(s => ({ value: s.id, label: s.name })),
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Multi-Store Inventory</h3>
      <Select
        options={storeOptions}
        value={selectedStore}
        onChange={(e) => setSelectedStore(e.target.value)}
        className="mb-4"
      />
      <div className="space-y-3">
        {(inventoryData || []).map((item) => (
          <div key={item.store_id} className="p-3 border border-gray-100 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-900">{item.store_name}</span>
              <span className={`text-sm ${item.current_stock < item.reorder_point ? 'text-red-600' : 'text-green-600'}`}>
                Stock: {item.current_stock} / {item.reorder_point}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MultiStoreView;