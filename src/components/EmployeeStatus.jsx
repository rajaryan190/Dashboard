import React from 'react';
import { Award, CalendarDays } from 'lucide-react';

function EmployeeStatus({ onViewAll }) {
  const totalEmployees = 154;
  const employeeData = [
    { label: 'Fulltime', value: 112, percentage: 48, color: 'bg-yellow-400' },
    { label: 'Contract', value: 112, percentage: 20, color: 'bg-cyan-500' },
    { label: 'Probation', value: 12, percentage: 22, color: 'bg-orange-500' },
    { label: 'WFH', value: 4, percentage: 20, color: 'bg-pink-500' },
  ];

  const topPerformer = {
    name: 'Daniel Esbella',
    role: 'IOS Developer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    performance: '99%',
  };

  return (
    <div className="bg-white rounded-xl shadow border p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Employee Status</h3>
        <button className="flex items-center px-3 py-1 border border-gray-200 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50">
          <CalendarDays className="w-4 h-4 mr-1 text-gray-500" />
          This Week
        </button>
      </div>

      {/* Total Employees */}
      <div className="text-right mb-2">
        <span className="text-sm text-gray-500">Total Employee</span>
        <div className="text-2xl font-bold text-gray-900">{totalEmployees}</div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 rounded-full overflow-hidden flex mb-6">
        {employeeData.map((item, i) => (
          <div
            key={i}
            className={`${item.color}`}
            style={{ width: `${item.percentage}%` }}
          />
        ))}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {employeeData.map((item, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg p-3 text-center"
          >
            <div className="text-xs text-gray-500">{item.label} ({item.percentage}%)</div>
            <div className="text-2xl font-bold text-gray-900">{item.value}</div>
          </div>
        ))}
      </div>

      {/* Top Performer */}
      <div className="border border-orange-200 bg-orange-50 rounded-lg p-4 flex items-center mb-6">
        <div className="flex-shrink-0">
          <Award className="w-5 h-5 text-orange-500 mr-2" />
        </div>
        <img
          src={topPerformer.avatar}
          alt={topPerformer.name}
          className="w-10 h-10 rounded-full mr-3"
        />
        <div className="flex-1">
          <div className="font-semibold text-gray-900">{topPerformer.name}</div>
          <div className="text-sm text-gray-500">{topPerformer.role}</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500">Performance</div>
          <div className="text-lg font-bold text-orange-600">{topPerformer.performance}</div>
        </div>
      </div>

      {/* Footer Button */}
      <button
        onClick={onViewAll}
        className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 text-sm font-medium"
      >
        View All Employees
      </button>
    </div>
  );
}

export default EmployeeStatus;
