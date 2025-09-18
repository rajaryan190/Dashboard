import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import EmployeeStatus from './EmployeeStatus';
import AttendanceChart from './AttendanceChart';
import ActivityList from './ActivityList';
import TodoList from './TodoList';
import EmployeeList from './EmployeeList';
import ClockInOutCard from './ClockInOutCard';
import EarningsCard from './EarningsCard';
import SalesChart from './SalesChart';
import { CalendarDays, ChevronDown, User, Clock, MessageCircle, Check } from 'lucide-react'; // Added Check

function Dashboard({ sidebarCollapsed, onToggleSidebar }) {
  const activities = [
    { id: '1', title: 'New lead assigned to you.', description: '', time: '2 hours ago', status: 'success' },
    { id: '2', title: 'Project "Website Redesign" due soon.', description: '', time: 'Yesterday', status: 'warning' },
    { id: '3', title: 'You have 3 new messages.', description: '', time: '3 days ago', status: 'error' },
  ];

  const employees = [
    { name: 'Anthony Lewis', department: 'Finance', role: 'Marketing Head', avatar: 'https://i.pravatar.cc/150?img=1' },
    { name: 'PHP Villalobos', department: 'Development', role: 'PHP Developer', avatar: 'https://i.pravatar.cc/150?img=2' },
    { name: 'Stephen Daniel', department: 'Executive', role: 'Executive', avatar: 'https://i.pravatar.cc/150?img=3' },
    { name: 'Douglas Martini', department: 'Management', role: 'Manager', avatar: 'https://i.pravatar.cc/150?img=4' },
  ];

  const invoices = [
    { 
      id: '1', 
      title: 'Redesign Website', 
      invoiceNumber: '#INVO02 - Logistics', 
      amount: '$3560', 
      status: 'Unpaid', 
      avatar: 'https://i.pravatar.cc/150?img=1' 
    },
    { 
      id: '2', 
      title: 'Module Completion', 
      invoiceNumber: '#INVO05 - Yip Corp', 
      amount: '$4175', 
      status: 'Unpaid', 
      avatar: 'https://i.pravatar.cc/150?img=2' 
    },
    { 
      id: '3', 
      title: 'Change on Emp Module', 
      invoiceNumber: '#INVO03 - Ignis LLP', 
      amount: '$6985', 
      status: 'Unpaid', 
      avatar: 'https://i.pravatar.cc/150?img=3' 
    },
    { 
      id: '4', 
      title: 'Changes on the Board', 
      invoiceNumber: '#INVO02 - Ignis LLP', 
      amount: '$1457', 
      status: 'Unpaid', 
      avatar: 'https://i.pravatar.cc/150?img=4' 
    },
    { 
      id: '5', 
      title: 'Hospital Management', 
      invoiceNumber: '#INVO06 - HCL Corp', 
      amount: '$6458', 
      status: 'Paid', 
      avatar: 'https://i.pravatar.cc/150?img=5' 
    },
  ];

  const schedules = [
    { 
      id: '1', 
      title: 'Interview Candidate - UI/UX Designer', 
      time: 'Thu, 15 Sep 2025 10:30 - 11:30', 
      participants: ['You', 'HR Team'], 
      status: 'Scheduled' 
    },
    { 
      id: '2', 
      title: 'Interview Candidate - iOS Developer', 
      time: 'Thu, 15 Sep 2025 11:30 - 12:30', 
      participants: ['You', 'Tech Lead'], 
      status: 'Scheduled' 
    },
  ];

  const birthdays = [
    { 
      id: '1', 
      name: 'Andrew Jemia', 
      role: 'Fullstack Developer', 
      date: 'Today', 
      avatar: 'https://i.pravatar.cc/150?img=6' 
    },
    { 
      id: '2', 
      name: 'iOS Zeen', 
      role: 'iOS Developer', 
      date: 'Tomorrow', 
      avatar: 'https://i.pravatar.cc/150?img=7' 
    },
    { 
      id: '3', 
      name: 'Mary Lewis', 
      role: 'UI/UX Designer', 
      date: '25 Jan 2025', 
      avatar: 'https://i.pravatar.cc/150?img=8' 
    },
    { 
      id: '4', 
      name: 'Douglas Martini', 
      role: 'Project Manager', 
      date: 'Jan 2025', 
      avatar: 'https://i.pravatar.cc/150?img=4' 
    },
  ];

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      {/* <Header onToggleSidebar={onToggleSidebar} /> */}
      
      {/* Main Content */}
      <main className="p-6 space-y-6">
        {/* Breadcrumb and Welcome */}
        <div className="flex justify-between items-center">
          <div>
            <nav className="flex space-x-2 text-sm text-gray-500">
              <a href="#" className="hover:text-gray-700">Dashboard</a>
              <span>/</span>
              <span className="text-gray-700">Admin Dashboard</span>
            </nav>
            <div className="mt-1">
              <h1 className="text-3xl font-bold text-gray-900">Welcome Back, Adrian</h1>
              <p className="text-gray-600">You have 21 New Leads & 14 Unread Leads</p>
            </div>
          </div>
          <div className="flex space-x-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Export
            </button>
            <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
              <option>2025</option>
              <option>2024</option>
              <option>2023</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
            Add Project
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Add New Leads
          </button>
        </div>

        {/* Grid Rows */}
        {/* Row 1: Employee Status, Clock-In/Out, Earnings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <EmployeeStatus />
          <ClockInOutCard />
          <EarningsCard />
        </div>

        {/* Row 2: Invoices (span 2 cols), Sales Chart */}
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8"><SalesChart /></div>
          <div className="lg:col-span-4">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Invoices</h3>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-md">Invoices</button>
                  <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md">Payments</button>
                  <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md">Overdue</button>
                </div>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-500">This Week</span>
                <CalendarDays className="w-5 h-5 text-gray-400" />
              </div>
              {invoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center">
                    <img src={invoice.avatar} alt="" className="w-8 h-8 rounded-full mr-3" />
                    <div>
                      <div className="font-medium text-gray-900">{invoice.title}</div>
                      <div className="text-sm text-gray-500">{invoice.invoiceNumber}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{invoice.amount}</div>
                    <div className="flex items-center text-sm">
                      {invoice.status === 'Paid' ? <Check className="w-3 h-3 text-green-500 mr-1" /> : <div className="w-3 h-3 bg-gray-400 rounded-full mr-1" />}
                      {invoice.status}
                    </div>
                  </div>
                </div>
              ))}
              <button className="mt-4 w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 text-sm">
                View All
              </button>
            </div>
          </div>
         
        </div>

        {/* Row 3: Schedules, Recent Activities, Birthdays */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Schedules</h3>
            {schedules.map((schedule) => (
              <div key={schedule.id} className="mb-4 pb-4 border-b border-gray-100 last:border-b-0 last:mb-0">
                <div className="font-medium text-gray-900">{schedule.title}</div>
                <div className="text-sm text-gray-500">{schedule.time}</div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-gray-600">Participants: {schedule.participants.join(', ')}</span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">{schedule.status}</span>
                </div>
              </div>
            ))}
            <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 text-sm">
              View All
            </button>
          </div>
          <ActivityList title="Recent Activities" activities={activities} />
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Birthdays</h3>
            {birthdays.map((birthday) => (
              <div key={birthday.id} className="flex items-center mb-4 last:mb-0">
                <img src={birthday.avatar} alt={birthday.name} className="w-10 h-10 rounded-full mr-3" />
                <div>
                  <div className="font-medium text-gray-900">{birthday.name}</div>
                  <div className="text-sm text-gray-500">{birthday.role}</div>
                </div>
                <div className="ml-auto text-sm text-gray-500">{birthday.date}</div>
              </div>
            ))}
            <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 text-sm">
              View All
            </button>
          </div>
        </div>

        {/* Row 4: Attendance Overview, Employees, Todo */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <AttendanceChart />
          <EmployeeList />
          <TodoList />
        </div>
      </main>
    </div>
  );
}

export default Dashboard;