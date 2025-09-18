import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from 'recharts';
import { CalendarDays } from 'lucide-react';

function AttendanceChart() {
  const data = [
    { name: 'Present', value: 59, color: '#22c55e' },   // green
    { name: 'Late', value: 21, color: '#0f766e' },      // teal
    { name: 'Permission', value: 2, color: '#eab308' }, // yellow
    { name: 'Absent', value: 15, color: '#ef4444' },    // red
  ];

  const totalAttendance = 120;

  return (
    <div className="bg-white rounded-xl shadow border p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Attendance Overview</h3>
        <button className="flex items-center px-3 py-1 border border-gray-200 rounded-md text-sm text-gray-600 hover:bg-gray-50">
          <CalendarDays className="w-4 h-4 mr-1" />
          Today
        </button>
      </div>

      {/* Semi-circle chart */}
      <div className="flex justify-center items-center relative mb-6">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="100%"     // makes it half-circle
              startAngle={180}
              endAngle={0}
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute top-16 text-center">
          <div className="text-2xl font-bold text-gray-900">{totalAttendance}</div>
          <p className="text-sm text-gray-500">Total Attendance</p>
        </div>
      </div>

      {/* Status list */}
      <div className="space-y-2 mb-4">
        {data.map((item, index) => (
          <div key={index} className="flex justify-between text-sm">
            <span className="flex items-center">
              <span
                className="w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: item.color }}
              ></span>
              {item.name}
            </span>
            <span className="font-medium">{item.value}%</span>
          </div>
        ))}
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between border-t border-gray-200 pt-3 mt-auto">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Total Absentees</span>
          <div className="flex -space-x-2">
            <img src="https://i.pravatar.cc/30?img=1" alt="emp1" className="w-6 h-6 rounded-full border-2 border-white" />
            <img src="https://i.pravatar.cc/30?img=2" alt="emp2" className="w-6 h-6 rounded-full border-2 border-white" />
            <img src="https://i.pravatar.cc/30?img=3" alt="emp3" className="w-6 h-6 rounded-full border-2 border-white" />
            <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center border-2 border-white">+1</span>
          </div>
        </div>
        <button className="text-sm text-orange-600 hover:underline">View Details</button>
      </div>
    </div>
  );
}

export default AttendanceChart;
