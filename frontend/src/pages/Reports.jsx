import React from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import { FiDownload, FiPrinter } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Reports = () => {
  const reports = [
    { id: 1, name: 'Monthly Inventory Report', date: '2024-01-31', type: 'PDF' },
    { id: 2, name: 'Demand Forecast Summary', date: '2024-01-28', type: 'Excel' },
    { id: 3, name: 'Cost Analysis Report', date: '2024-01-25', type: 'PDF' },
  ];

  const handleDownload = (report) => {
    toast.success(`Downloading ${report.name}...`);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
            <p className="text-gray-500 mt-1">Download and manage your analytics reports</p>
          </div>
          <Button variant="outline" onClick={() => toast.info('Generating new report...')}>
            Generate New Report
          </Button>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 text-left text-sm font-medium text-gray-600">Report Name</th>
                <th className="p-4 text-left text-sm font-medium text-gray-600">Date</th>
                <th className="p-4 text-left text-sm font-medium text-gray-600">Type</th>
                <th className="p-4 text-left text-sm font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="border-b border-gray-100">
                  <td className="p-4 font-medium text-gray-900">{report.name}</td>
                  <td className="p-4 text-gray-600">{report.date}</td>
                  <td className="p-4 text-gray-600">{report.type}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => handleDownload(report)} className="text-primary-600 hover:text-primary-700">
                        <FiDownload className="w-4 h-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-700">
                        <FiPrinter className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default Reports;