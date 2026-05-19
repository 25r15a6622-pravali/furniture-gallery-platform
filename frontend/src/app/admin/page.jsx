'use client'
// page.jsx
// Main Admin Dashboard Page
import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/admin/Sidebar';
import Navbar from '../../components/admin/Navbar';
import DashboardCard from '../../components/admin/DashboardCard';
import GalleryTable from '../../components/admin/GalleryTable';
import UploadForm from '../../components/admin/UploadForm';


// API endpoints
const API_BASE = 'http://localhost:8321/api';

// Dashboard icons
const dashboardIcons = {
  'Total Galleries': '🖼️',
  'Premium Galleries': '💎',
  'Free Galleries': '🎁',
  'Categories': '📂',
};

export default function AdminDashboard() {
  // Gallery state
  const [galleries, setGalleries] = useState([]);
  const [galleriesLoading, setGalleriesLoading] = useState(true);
  const [galleriesError, setGalleriesError] = useState(null);

  // Dashboard stats state
  const [stats, setStats] = useState([]);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState(null);

  // Upload state
  const [uploadLoading, setUploadLoading] = useState(false);
  const [uploadError, setUploadError] = useState(null);

  // Fetch galleries
  useEffect(() => {
    setGalleriesLoading(true);
    setGalleriesError(null);
    fetch(`${API_BASE}/galleries`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch galleries');
        return res.json();
      })
      .then((data) => setGalleries(data))
      .catch((err) => setGalleriesError(err.message))
      .finally(() => setGalleriesLoading(false));
  }, []);

  // Fetch dashboard stats
  useEffect(() => {
    setStatsLoading(true);
    setStatsError(null);
    fetch(`${API_BASE}/stats`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch stats');
        return res.json();
      })
      .then((data) => setStats(data))
      .catch((err) => setStatsError(err.message))
      .finally(() => setStatsLoading(false));
  }, []);

  // Handle gallery upload
  const handleUpload = async (newGallery) => {
    setUploadLoading(true);
    setUploadError(null);
    try {
      // Prepare form data for image upload
      const formData = new FormData();
      formData.append('title', newGallery.title);
      formData.append('description', newGallery.description);
      formData.append('category', newGallery.category);
      formData.append('premium', newGallery.premium);
      if (newGallery.imageFile) {
        formData.append('image', newGallery.imageFile);
      }
      const res = await fetch(`${API_BASE}/galleries`, {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) throw new Error('Failed to upload gallery');
      // Refresh galleries after upload
      const updated = await res.json();
      setGalleries((prev) => [...prev, updated]);
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setUploadLoading(false);
    }
  };

  // Handle edit (for demo, just alert)
  const handleEdit = (gallery) => {
    alert(`Edit gallery: ${gallery.title}`);
  };

  // Handle delete (optional: implement API call)
  const handleDelete = (id) => {
    setGalleries(galleries.filter((g) => g.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      {/* Sidebar */}
      <Sidebar />
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="p-8 flex flex-col gap-8">
          {/* Dashboard Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {statsLoading ? (
              <div className="col-span-4 text-center">Loading stats...</div>
            ) : statsError ? (
              <div className="col-span-4 text-center text-red-500">{statsError}</div>
            ) : (
              stats.map((stat) => (
                <DashboardCard
                  key={stat.title}
                  title={stat.title}
                  value={stat.value}
                  icon={dashboardIcons[stat.title] || '📊'}
                />
              ))
            )}
          </section>
          {/* Upload Form */}
          <UploadForm onSubmit={handleUpload} loading={uploadLoading} error={uploadError} />
          {/* Gallery Table */}
          <GalleryTable
            galleries={galleries}
            loading={galleriesLoading}
            error={galleriesError}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </main>
      </div>
    </div>
  );
}

