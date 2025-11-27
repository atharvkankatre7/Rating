import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import RatingStars from '../../components/RatingStars';
import api from '../../utils/api';

const StoreOwnerDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState({
    sortBy: 'created_at',
    sortOrder: 'DESC',
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const response = await api.get('/store-owner/dashboard');
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field) => {
    setSortConfig((prev) => ({
      sortBy: field,
      sortOrder: prev.sortBy === field && prev.sortOrder === 'ASC' ? 'DESC' : 'ASC',
    }));
  };

  const getSortedRatings = () => {
    if (!dashboardData?.ratings) return [];

    const sorted = [...dashboardData.ratings];
    sorted.sort((a, b) => {
      const aVal = a[sortConfig.sortBy];
      const bVal = b[sortConfig.sortBy];
      
      if (sortConfig.sortOrder === 'ASC') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    return sorted;
  };

  const getSortIndicator = (field) => {
    if (sortConfig.sortBy !== field) return ' ⇅';
    return sortConfig.sortOrder === 'ASC' ? ' ↑' : ' ↓';
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading">Loading dashboard...</div>
      </>
    );
  }

  if (!dashboardData || !dashboardData.store) {
    return (
      <>
        <Navbar />
        <div className="container">
          <div className="card">
            <div className="empty-state">
              <h3>No store found</h3>
              <p>You don't have a store associated with your account yet.</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  const sortedRatings = getSortedRatings();

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <div className="card-header">
            <h2>{dashboardData.store.name}</h2>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>
              {dashboardData.store.address}
            </p>
          </div>

          <div className="dashboard-stats">
            <div className="stat-card">
              <h3>Average Rating</h3>
              <div className="stat-value">{dashboardData.averageRating.toFixed(2)}</div>
              <div style={{ marginTop: '1rem' }}>
                <RatingStars value={dashboardData.averageRating} readOnly />
              </div>
            </div>
            <div className="stat-card">
              <h3>Total Ratings</h3>
              <div className="stat-value">{dashboardData.totalRatings}</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>User Ratings</h2>
          </div>

          {sortedRatings.length === 0 ? (
            <div className="empty-state">
              <h3>No ratings yet</h3>
              <p>Your store hasn't received any ratings yet.</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th onClick={() => handleSort('userName')}>
                      User Name{getSortIndicator('userName')}
                    </th>
                    <th onClick={() => handleSort('userEmail')}>
                      User Email{getSortIndicator('userEmail')}
                    </th>
                    <th onClick={() => handleSort('rating')}>
                      Rating{getSortIndicator('rating')}
                    </th>
                    <th onClick={() => handleSort('createdAt')}>
                      Date{getSortIndicator('createdAt')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedRatings.map((rating) => (
                    <tr key={rating.id}>
                      <td>{rating.userName}</td>
                      <td>{rating.userEmail}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <RatingStars value={rating.rating} readOnly />
                          <span>({rating.rating})</span>
                        </div>
                      </td>
                      <td>{new Date(rating.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default StoreOwnerDashboard;

