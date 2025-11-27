import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import RatingStars from '../../components/RatingStars';
import api from '../../utils/api';

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({
    sortBy: 'created_at',
    sortOrder: 'DESC',
  });
  const [ratingStore, setRatingStore] = useState(null);
  const [selectedRating, setSelectedRating] = useState(0);
  const [submittingRating, setSubmittingRating] = useState(false);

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
      const response = await api.get('/user/stores', { params });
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

  const openRatingModal = (store) => {
    setRatingStore(store);
    setSelectedRating(store.user_rating || 0);
  };

  const handleSubmitRating = async () => {
    if (selectedRating === 0) {
      alert('Please select a rating');
      return;
    }

    setSubmittingRating(true);
    try {
      await api.post('/user/ratings', {
        storeId: ratingStore.id,
        rating: selectedRating,
      });
      
      alert('Rating submitted successfully!');
      setRatingStore(null);
      fetchStores();
    } catch (error) {
      alert(error.response?.data?.message || 'Error submitting rating');
    } finally {
      setSubmittingRating(false);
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
            <h2>Browse Stores</h2>
          </div>

          <div className="filters">
            <div className="filters-row">
              <div className="form-group">
                <label>Search</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by store name or address"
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
            <div>
              {stores.map((store) => (
                <div key={store.id} className="store-card">
                  <h3>{store.name}</h3>
                  <p><strong>Email:</strong> {store.email}</p>
                  <p><strong>Address:</strong> {store.address}</p>
                  
                  <div className="store-rating">
                    <div>
                      <strong>Overall Rating:</strong>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                        <RatingStars value={store.average_rating} readOnly />
                        <span>({store.average_rating.toFixed(2)} / 5.0)</span>
                      </div>
                    </div>
                    
                    <div>
                      <strong>Your Rating:</strong>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                        {store.user_rating ? (
                          <>
                            <RatingStars value={store.user_rating} readOnly />
                            <span>({store.user_rating} / 5)</span>
                          </>
                        ) : (
                          <span style={{ color: '#999' }}>Not rated yet</span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => openRatingModal(store)}
                      className="btn btn-primary btn-small"
                    >
                      {store.user_rating ? 'Update Rating' : 'Submit Rating'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {ratingStore && (
        <div className="modal-overlay" onClick={() => setRatingStore(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{ratingStore.user_rating ? 'Update' : 'Submit'} Rating</h2>
              <button onClick={() => setRatingStore(null)} className="modal-close">
                ×
              </button>
            </div>

            <div style={{ textAlign: 'center' }}>
              <h3 style={{ marginBottom: '1rem' }}>{ratingStore.name}</h3>
              <p style={{ marginBottom: '2rem' }}>Select your rating (1-5 stars)</p>
              
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
                <RatingStars
                  value={selectedRating}
                  onChange={setSelectedRating}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button
                  onClick={handleSubmitRating}
                  className="btn btn-primary"
                  disabled={submittingRating || selectedRating === 0}
                >
                  {submittingRating ? 'Submitting...' : 'Submit Rating'}
                </button>
                <button
                  onClick={() => setRatingStore(null)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserStores;

