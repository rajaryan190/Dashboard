import React, { useState } from 'react';
import { Clock, CalendarDays, ChevronDown } from 'lucide-react';

function ClockInOutCard() {
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');
  const [selectedDate, setSelectedDate] = useState('Today');

  const employeeClockData = [
    {
      id: '1',
      name: 'Daniel Esbella',
      role: 'UI/UX Designer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&face',
      clockInTime: '09:15',
    },
    {
      id: '2',
      name: 'Doglas Martini',
      role: 'Project Manager',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b75961e8?w=100&h=100&fit=crop&face',
      clockInTime: '09:36',
    },
    {
      id: '3',
      name: 'Brian Villalobos',
      role: 'PHP Developer',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&face',
      clockInTime: '09:15',
      clockOutTime: '09:45 AM',
      productionTime: '09:21 Hrs',
    },
    {
      id: '4',
      name: 'Anthony Lewis',
      role: 'Marketing Head',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&face',
      clockInTime: '08:35',
      statusBadge: '30 Min',
      statusBadgeColor: 'bg-green-100 text-green-700',
      isLate: true,
    },
  ];

  const regularEmployees = employeeClockData.filter(emp => !emp.isLate);
  const lateEmployees = employeeClockData.filter(emp => emp.isLate);

  return (
    <div className="bg-white rounded-lg shadow p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Clock-In/Out</h3>
        <Clock className="w-5 h-5 text-gray-400" />
      </div>
      <div className="flex space-x-2 mb-6">
        <div className="relative">
          <select 
            value={selectedDepartment} 
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>All Departments</option>
            <option>Design</option>
            <option>Development</option>
          </select>
        </div>
        <div className="relative">
          <select 
            value={selectedDate} 
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Today</option>
            <option>Yesterday</option>
            <option>This Week</option>
          </select>
          <ChevronDown className="absolute right-2 top-2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto space-y-4">
        {regularEmployees.map((employee, index) => (
          <div key={employee.id} className="flex items-center border-b border-dashed border-gray-200 pb-3 last:border-b-0">
            <img src={employee.avatar} alt={employee.name} className="w-10 h-10 rounded-full mr-3" />
            <div className="flex-1">
              <div className="font-medium text-gray-900">{employee.name}</div>
              <div className="text-sm text-gray-500">{employee.role}</div>
            </div>
            {employee.clockInTime && (
              <div className="flex items-center text-sm text-green-600 ml-4">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                {employee.clockInTime}
              </div>
            )}
          </div>
        ))}

        {lateEmployees.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3">Late</h4>
            {lateEmployees.map((employee) => (
              <div key={employee.id} className="flex items-center border-b border-dashed border-gray-200 pb-3 last:border-b-0">
                <img src={employee.avatar} alt={employee.name} className="w-10 h-10 rounded-full mr-3" />
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{employee.name}</div>
                  <div className="text-sm text-gray-500">{employee.role}</div>
                </div>
                <div className="ml-4">
                  {employee.statusBadge && (
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${employee.statusBadgeColor}`}>
                      {employee.statusBadge}
                    </span>
                  )}
                  {employee.clockInTime && (
                    <div className="flex items-center text-sm text-red-600 mt-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                      {employee.clockInTime}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <button className="mt-4 w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 text-sm">
        View All Attendance
      </button>
    </div>
  );
}

export default ClockInOutCard;