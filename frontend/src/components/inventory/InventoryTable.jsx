import React from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

const InventoryTable = ({ items, onEdit, onDelete }) => {
  const defaultItems = [
    { id: 1, product_name: 'Laptop', sku: 'LAP001', current_stock: 45, reorder_point: 20, status: 'Healthy' },
    { id: 2, product_name: 'Smartphone', sku: 'PHN001', current_stock: 12, reorder_point: 25, status: 'Low' },
  ];

  const data = items || defaultItems;

  const getStatusColor = (status) => {
    if (status === 'Critical') return 'text-red-600 bg-red-50';
    if (status === 'Low') return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-gray-600">Product</th>
              <th className="text-left p-4 text-sm font-medium text-gray-600">SKU</th>
              <th className="text-left p-4 text-sm font-medium text-gray-600">Current Stock</th>
              <th className="text-left p-4 text-sm font-medium text-gray-600">Reorder Point</th>
              <th className="text-left p-4 text-sm font-medium text-gray-600">Status</th>
              <th className="text-left p-4 text-sm font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-4 font-medium text-gray-900">{item.product_name}</td>
                <td className="p-4 text-gray-600">{item.sku}</td>
                <td className="p-4 text-gray-900">{item.current_stock}</td>
                <td className="p-4 text-gray-600">{item.reorder_point}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button onClick={() => onEdit?.(item)} className="text-blue-600 hover:text-blue-700">
                      <FiEdit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => onDelete?.(item.id)} className="text-red-600 hover:text-red-700">
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryTable;