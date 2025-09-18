import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

function EmployeeCard({ name, role, amount, change, changeType, avatar }) {
  const changeTextColor = changeType === 'positive' ? 'text-green-600' : 'text-red-600';
  const ChangeIcon = changeType === 'positive' ? ArrowUp : ArrowDown;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center mb-4">
        <img src={avatar} alt={name} className="w-12 h-12 rounded-full mr-4" />
        <div>
          <h3 className="font-semibold text-gray-900">{name}</h3>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-500">Revenue</p>
          <p className="text-2xl font-bold text-gray-900">{amount}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">Change</p>
          <div className={`flex items-center text-sm font-medium ${changeTextColor}`}>
            <ChangeIcon className="w-4 h-4 mr-1" />
            {changeType === 'positive' ? '+' : ''}{change}
          </div>
        </div>
      </div>
      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 text-sm">
        View Profile
      </button>
    </div>
  );
}

export default EmployeeCard;