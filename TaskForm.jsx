
import React, { useState } from 'react';

const TaskForm = ({ token, onTaskAdded }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    isCompleted: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://localhost:7234//api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setFormData({ title: '', description: '', isCompleted: false });
        onTaskAdded(); // Refresh task list
      } else {
        setError('Failed to create task');
      }
    } catch (error) {
      setError('Network error - Backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      background: 'white',
      padding: '30px',
      borderRadius: '20px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      marginBottom: '30px'
    }}>
      {error && <div style={{background: '#fef2f2', color: '#ef4444', padding: '15px', borderRadius: '10px', marginBottom: '20px'}}>{error}</div>}
      
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px'}}>
        <input
          name="title"
          placeholder="Task Title (C SHARP)"
          value={formData.title}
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
          name="description"
          placeholder="Description (Complete Basics)"
          value={formData.description}
          onChange={handleChange}
          required
          style={{
            padding: '15px',
            border: '2px solid #e5e7eb',
            borderRadius: '12px',
            fontSize: '16px'
          }}
        />
      </div>
      
      <div style={{display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '20px'}}>
        <label style={{display: 'flex', alignItems: 'center', gap: '10px', fontSize: '16px'}}>
          <input
            type="checkbox"
            name="isCompleted"
            checked={formData.isCompleted}
            onChange={handleChange}
          />
          Mark as Completed
        </label>
        <button 
          type="submit" 
          disabled={loading}
          style={{
            padding: '15px 30px',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer',
            flexShrink: 0
          }}
        >
          {loading ? 'Adding...' : '➕ Create Task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
