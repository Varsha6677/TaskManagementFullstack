
import React, { useState } from 'react';

const LoginForm = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
    //   const response = await fetch('/api/auth/register', {
        const response = await fetch('https://localhost:7234/api/Auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        onLogin(data.token, formData.fullName);
      } else {
        setError('Registration failed');
      }
    } catch (error) {
      setError('Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      maxWidth: '500px',
      margin: '0 auto',
      padding: '40px',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{textAlign: 'center', marginBottom: '30px', color: '#1f2937'}}>👤 Login</h2>
      {error && <div style={{background: '#fef2f2', color: '#ef4444', padding: '15px', borderRadius: '10px', marginBottom: '20px'}}>{error}</div>}
      
      <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
        <input
          type="email"
          name="email"
          placeholder="test@test.com"
          value={formData.email}
          onChange={handleChange}
          required
          style={{
            padding: '15px',
            border: '2px solid #e5e7eb',
            borderRadius: '12px',
            fontSize: '16px'
          }}
        />
        <input
          type="text"
          name="fullName"
          placeholder="Your Name"
          value={formData.fullName}
          onChange={handleChange}
          required
          style={{
            padding: '15px',
            border: '2px solid #e5e7eb',
            borderRadius: '12px',
            fontSize: '16px'
          }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password must be 6 characters atleast!"
          value={formData.password}
          onChange={handleChange}
        //   readOnly
          style={{
            padding: '15px',
            border: '2px solid #e5e7eb',
            borderRadius: '12px',
            fontSize: '16px',
            background: '#f9fafb'
          }}
        />
        <button 
          type="submit" 
          disabled={loading}
          style={{
            padding: '15px',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Creating...' : '🚀 Register & Login'}
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
