// Sidebar.jsx
// Sidebar navigation for the admin dashboard
import React from 'react';

const navItems = [
  { label: 'Dashboard', href: '/admin' },
  { label: 'Upload Gallery', href: '/admin/upload' },
  { label: 'Categories', href: '/admin/categories' },
  { label: 'Users', href: '/admin/users' },
  { label: 'Settings', href: '/admin/settings' },
];

export default function Sidebar() {
  return (
    <aside className="bg-gray-900 text-gray-100 w-64 min-h-screen p-6 flex flex-col gap-6">
      <h2 className="text-2xl font-bold mb-8 tracking-tight">Admin Panel</h2>
      <nav className="flex flex-col gap-4">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="rounded px-4 py-2 hover:bg-gray-800 transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
