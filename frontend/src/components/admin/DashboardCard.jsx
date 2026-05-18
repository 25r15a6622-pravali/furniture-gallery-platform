// DashboardCard.jsx
// Card component for dashboard overview stats
import React from 'react';

// No changes needed for loading/error, handled in parent
export default function DashboardCard({ title, value, icon }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 flex items-center gap-4 min-w-[150px]">
      <div className="text-3xl text-blue-500">{icon}</div>
      <div>
        <div className="text-lg font-semibold text-gray-700 dark:text-gray-200">{title}</div>
        <div className="text-2xl font-bold text-gray-900 dark:text-white">{value}</div>
      </div>
    </div>
  );
}
