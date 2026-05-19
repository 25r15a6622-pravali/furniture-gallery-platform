// UploadForm.jsx
// Form to upload a new gallery item
import React, { useState } from 'react';

const mockCategories = [
  'Living Room',
  'Bedroom',
  'Office',
  'Outdoor',
];

export default function UploadForm({ onSubmit, loading, error }) {
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(mockCategories[0]);
  const [premium, setPremium] = useState(false);
  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  // Handle image upload
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
      setImageFile(e.target.files[0]);
    }
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass form data to parent
    onSubmit({
      title,
      description,
      category,
      premium,
      imageFile,
    });
    // Reset form
    setTitle('');
    setDescription('');
    setCategory(mockCategories[0]);
    setPremium(false);
    setImage(null);
    setImageFile(null);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 flex flex-col gap-4 mt-8 max-w-xl mx-auto">
      <h3 className="text-xl font-bold mb-2">Upload New Gallery</h3>
      {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
      <input
        type="text"
        placeholder="Title"
        className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        disabled={loading}
      />
      <textarea
        placeholder="Description"
        className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
        disabled={loading}
      />
      <select
        className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        disabled={loading}
      >
        {mockCategories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <div className="flex items-center gap-2">
        <label className="font-medium">Premium:</label>
        <input
          type="checkbox"
          checked={premium}
          onChange={() => setPremium(!premium)}
          disabled={loading}
        />
        <span className="text-sm text-gray-500">(Check for premium gallery)</span>
      </div>
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="p-2"
        disabled={loading}
      />
      {image && (
        <img src={image} alt="Preview" className="w-32 h-32 object-cover rounded-lg mt-2" />
      )}
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
        disabled={loading}
      >
        {loading ? 'Uploading...' : 'Submit'}
      </button>
    </form>
  );
}
