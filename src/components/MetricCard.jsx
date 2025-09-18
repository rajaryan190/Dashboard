import React from 'react';
import { DivideIcon as LucideIcon, ArrowUp, ArrowDown } from 'lucide-react';

function MetricCard({ 
  title, 
  value, 
  subtitle,
  change,
  changeType = 'positive',
  icon: Icon,
  iconColor = 'text-blue-500'
}) {
  const iconBgColor = iconColor.replace('text-', 'bg-') + '-50';
  const changeTextColor = changeType === 'positive' ? 'text-green-600' : 'text-red-600';
  const ChangeIcon = changeType === 'positive' ? ArrowUp : ArrowDown;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        {Icon && (
          <div className={`p-2 rounded-lg ${iconBgColor}`}>
            <Icon className={`w-5 h-5 ${iconColor}`} />
          </div>
        )}
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
      {subtitle && (
        <p className="text-sm text-gray-500">{subtitle}</p>
      )}
      {change && (
        <div className="flex items-center mt-2">
          <div className={`flex items-center text-sm font-medium ${changeTextColor}`}>
            <ChangeIcon className="w-4 h-4 mr-1" />
            {changeType === 'positive' ? '+' : ''}{change}
          </div>
          <span className="text-sm text-gray-500 ml-1">vs last month</span>
        </div>
      )}
    </div>
  );
}

export default MetricCard;