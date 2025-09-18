import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FolderOpen, 
  BarChart3, 
  Activity, 
  Target, 
  DollarSign, 
  MessageSquare, 
  Calendar, 
  Search, 
  LogOut, 
  User, 
  ChevronDown, 
  ChevronRight, 
  UserRoundSearch, 
  UserPlus,
  FileText,
  Mail,
  Edit,
  Clock,
  Settings,
  Lock,
  PlusCircle,
  FilePlus,
  Briefcase,
  Shield,
  File,
  Info,
  Landmark,
  Users2,
  FileSpreadsheet,
  Phone,
  Globe,
  MapPin,
  Check,
  List 
} from 'lucide-react';

function Sidebar({ isCollapsed }) {
  const [expandedMenu, setExpandedMenu] = useState(null);
  const [activeItem, setActiveItem] = useState('Dashboard');

  const toggleSubmenu = (menuId) => {
    setExpandedMenu(expandedMenu === menuId ? null : menuId);
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, active: true, hot: true, link: '#' },
    { 
      id: 'leads', 
      label: 'Leads Management', 
      icon: Users, 
      hasSubmenu: true,
      submenu: [
        { label: 'Leads Dashboard', icon: UserRoundSearch, active: false, link: '#' },
        { label: 'All Leads', icon: UserRoundSearch, active: false, link: '#' },
        { label: 'New Leads', icon: UserPlus, active: false, link: '#' },
        { label: 'Unread Leads', icon: UserPlus, active: false, link: '#' }
      ]
    },
    { id: 'pipeline', label: 'Pipeline', icon: BarChart3, link: '#' },
    { id: 'leadsStatus', label: 'Leads Status', icon: Activity, link: '#' },
    { id: 'analysis', label: 'Analysis', icon: BarChart3, link: '#' },
    { 
      id: 'channels', 
      label: 'Channels', 
      icon: Globe,
      hasSubmenu: true,
      submenu: [
        { label: 'Meta', icon: Globe, active: false, link: '#' },
        { label: 'Google Sheet', icon: FileSpreadsheet, active: false, link: '#' },
        { label: 'Indiamart', icon: MapPin, active: false, link: '#' },
        { label: 'Just Dial', icon: Phone, active: false, link: '#' },
        { label: 'Client', icon: Users2, active: false, link: '#' }
      ]
    },
    { id: 'project', label: 'Project', icon: FolderOpen, link: '#' },
    { 
      id: 'hrm', 
      label: 'HRM', 
      icon: Users2,
      hasSubmenu: true,
      submenu: [
        { label: 'Employee', icon: Users, active: false, link: '#' },
        { label: 'Add Employee', icon: PlusCircle, active: true, link: '#' },
        { label: 'All Employee List', icon: Users, active: false, link: '#' },
        { label: 'Resigning', icon: LogOut, active: false, link: '#' },
        { label: 'Generate Offer Letter', icon: FilePlus, active: false, link: '#' },
        { label: 'Department', icon: Briefcase, active: false, link: '#' },
        { label: 'Designation', icon: Shield, active: false, link: '#' },
        { label: 'Policy', icon: File, active: false, link: '#' },
        { label: 'Attendance', icon: Clock, active: false, link: '#' }
      ]
    },
    { id: 'application', label: 'Application', icon: Edit, link: '#' },
    { id: 'chat', label: 'Chat', icon: MessageSquare, link: '#' },
    { id: 'email', label: 'Email', icon: Mail, link: '#' },
    { id: 'toDo', label: 'To-Do', icon: Check, link: '#' },
    { id: 'calendar', label: 'Calendar', icon: Calendar, link: '#' },
    { id: 'notes', label: 'Notes', icon: FileText, link: '#' },
    { id: 'myExpenses', label: 'My Expenses', icon: DollarSign, link: '#' },
    { id: 'quotation', label: 'Quotation', icon: FileText, link: '#' },
    { id: 'invoice', label: 'Invoice', icon: FileText, link: '#' },
    { id: 'script', label: 'Script', icon: File, link: '#' },
    { 
      id: 'administration', 
      label: 'Administration', 
      icon: Settings,
      hasSubmenu: true,
      submenu: [
        { label: 'Business Info', icon: Info, active: false, link: '#' },
        { label: 'Office Time', icon: Clock, active: false, link: '#' },
        { label: 'Series', icon: List, active: false, link: '#' },
        { label: 'Settings', icon: Settings, active: false, link: '#' }
      ]
    },
    { id: 'profile', label: 'Profile', icon: User, active: true, link: '#' },
    { id: 'changePassword', label: 'Change Password', icon: Lock, link: '#' },
    { id: 'manageRole', label: 'Manage Role', icon: Users2, link: '#' },
    { id: 'logout', label: 'Logout', icon: LogOut, link: '#' }
  ];

  return (
    <div className={`bg-white h-full flex flex-col ${isCollapsed ? 'w-20' : 'w-64'} border-r border-gray-200`}>
     

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <div key={item.id}>
            {item.hasSubmenu ? (
              <button
                onClick={() => toggleSubmenu(item.id)}
                className={`flex items-center w-full p-2 rounded-lg ${activeItem === item.label ? 'bg-orange-500 text-white' : 'text-gray-600 hover:bg-gray-100'} ${isCollapsed ? 'justify-center' : 'justify-start'}`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {!isCollapsed && (
                  <span className="flex-1 text-left">
                    {item.label}
                    {item.hot && <span className="ml-2 px-1 py-0.5 text-xs bg-red-500 text-white rounded">HOT</span>}
                  </span>
                )}
                <ChevronRight className={`w-4 h-4 transition-transform ${expandedMenu === item.id ? 'rotate-90' : ''}`} />
              </button>
            ) : (
              <a
                href={item.link}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveItem(item.label);
                }}
                className={`flex items-center p-2 rounded-lg ${activeItem === item.label ? 'bg-orange-500 text-white' : 'text-gray-600 hover:bg-gray-100'} ${isCollapsed ? 'justify-center' : 'justify-start'}`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {!isCollapsed && (
                  <span className="flex-1 text-left">
                    {item.label}
                    {item.hot && <span className="ml-2 px-1 py-0.5 text-xs bg-red-500 text-white rounded">HOT</span>}
                  </span>
                )}
              </a>
            )}
            {!isCollapsed && item.hasSubmenu && expandedMenu === item.id && (
              <div className="ml-6 mt-2 space-y-1">
                {item.submenu?.map((subItem) => (
                  <a
                    key={subItem.label}
                    href={subItem.link}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveItem(subItem.label);
                    }}
                    className={`flex items-center p-2 rounded-lg ${activeItem === subItem.label ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    <subItem.icon className="w-4 h-4 mr-3" />
                    <span className="text-sm">{subItem.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;