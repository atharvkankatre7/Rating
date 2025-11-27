import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../utils/api';
import CreateStoreModal from './CreateStoreModal';

const AdminStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({
    sortBy: 'created_at',
    sortOrder: 'DESC',
  });
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchStores();
  }, [search, sortConfig]);

  const fetchStores = async () => {
    setLoading(true);
    try {
      const params = {
        search,
        ...sortConfig,
      };
      const response = await api.get('/admin/stores', { params });
      setStores(response.data);
    } catch (error) {
      console.error('Error fetching stores:', error);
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

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this store?')) return;

    try {
      await api.delete(`/admin/stores/${id}`);
      fetchStores();
    } catch (error) {
      alert(error.response?.data?.message || 'Error deleting store');
    }
  };

  const getSortIndicator = (field) => {
    if (sortConfig.sortBy !== field) return ' ⇅';
    return sortConfig.sortOrder === 'ASC' ? ' ↑' : ' ↓';
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <div className="card-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Manage Stores</h2>
              <button onClick={() => setShowModal(true)} className="btn btn-primary">
                Add New Store
              </button>
            </div>
          </div>

          <div className="filters">
            <div className="filters-row">
              <div className="form-group">
                <label>Search</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by name or address"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="loading">Loading stores...</div>
          ) : stores.length === 0 ? (
            <div className="empty-state">
              <h3>No stores found</h3>
              <p>Try adjusting your search</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th onClick={() => handleSort('name')}>
                      Name{getSortIndicator('name')}
                    </th>
                    <th onClick={() => handleSort('email')}>
                      Email{getSortIndicator('email')}
                    </th>
                    <th onClick={() => handleSort('address')}>
                      Address{getSortIndicator('address')}
                    </th>
                    <th onClick={() => handleSort('average_rating')}>
                      Rating{getSortIndicator('average_rating')}
                    </th>
                    <th>Total Ratings</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {stores.map((store) => (
                    <tr key={store.id}>
                      <td>{store.name}</td>
                      <td>{store.email}</td>
                      <td>{store.address}</td>
                      <td>{store.average_rating.toFixed(2)} ⭐</td>
                      <td>{store.total_ratings}</td>
                      <td>
                        <div className="table-actions">
                          <button
                            onClick={() => handleDelete(store.id)}
                            className="btn btn-danger btn-small"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <CreateStoreModal
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            fetchStores();
          }}
        />
      )}
    </>
  );
};

export default AdminStores;

