import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../utils/api';
import CreateUserModal from './CreateUserModal';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    role: '',
    search: '',
  });
  const [sortConfig, setSortConfig] = useState({
    sortBy: 'created_at',
    sortOrder: 'DESC',
  });
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, [filters, sortConfig]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const params = {
        ...filters,
        ...sortConfig,
      };
      const response = await api.get('/admin/users', { params });
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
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

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      await api.delete(`/admin/users/${id}`);
      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || 'Error deleting user');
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
              <h2>Manage Users</h2>
              <button onClick={() => setShowModal(true)} className="btn btn-primary">
                Add New User
              </button>
            </div>
          </div>

          <div className="filters">
            <div className="filters-row">
              <div className="form-group">
                <label>Role</label>
                <select
                  name="role"
                  className="form-control"
                  value={filters.role}
                  onChange={handleFilterChange}
                >
                  <option value="">All Roles</option>
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                  <option value="store_owner">Store Owner</option>
                </select>
              </div>
              <div className="form-group">
                <label>Search</label>
                <input
                  type="text"
                  name="search"
                  className="form-control"
                  placeholder="Search by name, email, or address"
                  value={filters.search}
                  onChange={handleFilterChange}
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="loading">Loading users...</div>
          ) : users.length === 0 ? (
            <div className="empty-state">
              <h3>No users found</h3>
              <p>Try adjusting your filters</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th onClick={() => handleSort('id')}>
                      ID{getSortIndicator('id')}
                    </th>
                    <th onClick={() => handleSort('name')}>
                      Name{getSortIndicator('name')}
                    </th>
                    <th onClick={() => handleSort('email')}>
                      Email{getSortIndicator('email')}
                    </th>
                    <th onClick={() => handleSort('address')}>
                      Address{getSortIndicator('address')}
                    </th>
                    <th onClick={() => handleSort('role')}>
                      Role{getSortIndicator('role')}
                    </th>
                    <th>Rating</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.address}</td>
                      <td style={{ textTransform: 'capitalize' }}>
                        {user.role.replace('_', ' ')}
                      </td>
                      <td>
                        {user.role === 'store_owner' && user.rating !== undefined
                          ? user.rating.toFixed(2)
                          : 'N/A'}
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            onClick={() => handleDelete(user.id)}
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
        <CreateUserModal
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            fetchUsers();
          }}
        />
      )}
    </>
  );
};

export default AdminUsers;

