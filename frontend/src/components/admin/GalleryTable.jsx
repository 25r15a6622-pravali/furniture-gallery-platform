// GalleryTable.jsx
// Table to display gallery items
import React from 'react';

export default function GalleryTable({ galleries, onEdit, onDelete, loading, error }) {
  if (loading) {
    return <div className="text-center py-8">Loading galleries...</div>;
  }
  if (error) {
    return <div className="text-center py-8 text-red-500">{error}</div>;
  }
  if (!galleries || galleries.length === 0) {
    return <div className="text-center py-8 text-gray-500">No galleries found.</div>;
  }
  return (
    <div className="overflow-x-auto rounded-xl shadow-md bg-white dark:bg-gray-900 mt-8">
      <table className="min-w-full text-left">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            <th className="p-4">Image</th>
            <th className="p-4">Title</th>
            <th className="p-4">Category</th>
            <th className="p-4">Premium</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {galleries.map((gallery) => (
            <tr key={gallery.id} className="border-b border-gray-200 dark:border-gray-800">
              <td className="p-4">
                <img src={gallery.image} alt={gallery.title} className="w-16 h-16 object-cover rounded-lg" />
              </td>
              <td className="p-4">{gallery.title}</td>
              <td className="p-4">{gallery.category}</td>
              <td className="p-4">
                {gallery.premium ? (
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">Premium</span>
                ) : (
                  <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs">Free</span>
                )}
              </td>
              <td className="p-4 flex gap-2">
                <button
                  className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                  onClick={() => onEdit(gallery)}
                >
                  Edit
                </button>
                <button
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  onClick={() => onDelete(gallery.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
