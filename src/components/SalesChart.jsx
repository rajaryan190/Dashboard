import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ChevronDown } from 'lucide-react';

function SalesChart() {
  // Sample monthly data
  const data = [
    { month: 'Jan', income: 100, expenses: 80 },
    { month: 'Feb', income: 90, expenses: 60 },
    { month: 'Mar', income: 70, expenses: 50 },
    { month: 'Apr', income: 140, expenses: 100 },
    { month: 'May', income: 120, expenses: 80 },
    { month: 'Jun', income: 110, expenses: 60 },
    { month: 'Jul', income: 130, expenses: 100 },
    { month: 'Aug', income: 125, expenses: 100 },
    { month: 'Sep', income: 120, expenses: 100 },
    { month: 'Oct', income: 100, expenses: 70 },
    { month: 'Nov', income: 90, expenses: 80 },
    { month: 'Dec', income: 150, expenses: 100 },
  ];

  return (
    <div className="bg-white rounded-xl shadow border p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Sales Overview</h3>
        <div className="flex items-center text-sm text-gray-600 cursor-pointer">
          All Departments <ChevronDown className="w-4 h-4 ml-1" />
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" stackId="a" fill="#f97316" name="Income" />
            <Bar dataKey="expenses" stackId="a" fill="#e5e7eb" name="Expenses" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Footer */}
      <div className="mt-4 text-xs text-gray-500 text-right">
        Last Updated: 3:30 PM
      </div>
    </div>
  );
}

export default SalesChart;
