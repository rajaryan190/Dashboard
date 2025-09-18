import React from 'react';

function ChartCard({ title, data, color }) {
  const maxValue = Math.max(...data.map(d => d.value));
  
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <div className="space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-end justify-between h-8">
            <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
              <div 
                className={`h-full rounded-full ${color}`} 
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              ></div>
            </div>
            <span className="text-sm text-gray-600">{item.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChartCard;