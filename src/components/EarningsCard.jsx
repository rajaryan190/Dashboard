import React from 'react';
import { DollarSign } from 'lucide-react';

function EarningsCard() {
  const earningsItems = [
    { id: 1, amount: '$2145', change: '+10.2%', iconColor: 'text-purple-600' },
    { id: 2, amount: '$2145', change: '+10.2%', iconColor: 'text-purple-600' },
    { id: 3, amount: '$2145', change: '+10.2%', iconColor: 'text-purple-600' },
    { id: 4, amount: '$2145', change: '+10.2%', iconColor: 'text-purple-600' },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6 h-full">
      <div className="grid grid-cols-2 gap-4 h-full">
        {earningsItems.map((item) => (
          <div key={item.id} className="text-center border-r border-gray-100 last:border-r-0">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${item.iconColor} mb-4`}>
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Earnings</h3>
            <p className="text-2xl font-bold text-gray-900">{item.amount}</p>
            <p className={`text-sm ${item.change.includes('+') ? 'text-green-600' : 'text-red-600'}`}>
              {item.change}
            </p>
          </div>
        ))}
      </div>
      <button className="mt-6 w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 text-sm">
        View All
      </button>
    </div>
  );
}

export default EarningsCard;