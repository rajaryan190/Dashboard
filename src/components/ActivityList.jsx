import React from 'react';
import { Eye } from 'lucide-react';

function ActivityList({ title, activities, showViewAll = true }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return 'text-green-600 bg-green-50';
      case 'warning':
        return 'text-yellow-600 bg-yellow-50';
      case 'error':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        {showViewAll && (
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
            View All <Eye className="ml-1 w-4 h-4" />
          </button>
        )}
      </div>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${getStatusColor(activity.status)}`}></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{activity.title}</p>
              {activity.amount && (
                <p className="text-sm text-gray-500 truncate">{activity.amount}</p>
              )}
              <p className="text-xs text-gray-500 mt-1">{activity.description}</p>
            </div>
            <div className="flex-shrink-0 text-xs text-gray-500">{activity.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActivityList;