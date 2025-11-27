import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../utils/api';
import { validatePassword } from '../../utils/validation';

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    oldPassword: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
    setSuccessMessage('');
    setErrorMessage('');
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.oldPassword) {
      newErrors.oldPassword = 'Old password is required';
    }
    
    const passwordError = validatePassword(formData.password);
    if (passwordError) newErrors.password = passwordError;
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (!validate()) return;

    setLoading(true);

    try {
      await api.post('/auth/change-password', {
        oldPassword: formData.oldPassword,
        password: formData.password,
      });
      
      setSuccessMessage('Password changed successfully!');
      setFormData({
        oldPassword: '',
        password: '',
        confirmPassword: '',
      });
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || 'Failed to change password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div className="card-header">
            <h2>Change Password</h2>
          </div>

          {successMessage && (
            <div className="success-message" style={{ marginBottom: '1rem', padding: '1rem', background: '#d4edda', borderRadius: '6px', color: '#155724' }}>
              {successMessage}
            </div>
          )}

          {errorMessage && (
            <div className="error-message" style={{ marginBottom: '1rem', padding: '1rem', background: '#f8d7da', borderRadius: '6px', color: '#721c24' }}>
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="oldPassword">Current Password</label>
              <input
                type="password"
                id="oldPassword"
                name="oldPassword"
                className={`form-control ${errors.oldPassword ? 'error' : ''}`}
                value={formData.oldPassword}
                onChange={handleChange}
              />
              {errors.oldPassword && <div className="error-message">{errors.oldPassword}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="password">New Password (8-16 chars, 1 uppercase, 1 special)</label>
              <input
                type="password"
                id="password"
                name="password"
                className={`form-control ${errors.password ? 'error' : ''}`}
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <div className="error-message">{errors.password}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className={`form-control ${errors.confirmPassword ? 'error' : ''}`}
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Changing Password...' : 'Change Password'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ChangePassword;

