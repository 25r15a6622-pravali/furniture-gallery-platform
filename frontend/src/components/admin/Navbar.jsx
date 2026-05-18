// Navbar.jsx
// Top navigation bar for admin dashboard
import React from 'react';

export default function Navbar() {
  return (
    <header className="w-full bg-white dark:bg-gray-900 shadow flex items-center justify-between px-8 py-4">
      <div className="text-xl font-bold text-gray-900 dark:text-white">Furniture Gallery Admin</div>
      <div className="flex items-center gap-4">
        <span className="text-gray-600 dark:text-gray-300">Admin</span>
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="Admin Avatar"
          className="w-10 h-10 rounded-full border-2 border-blue-500"
        />
      </div>
    </header>
  );
}
