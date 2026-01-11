
import React from 'react';

const TaskItem = ({ task, token, onUpdate, onDelete }) => {
  const toggleComplete = async () => {
    try {
      const response = await fetch(`/api/tasks/${task.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ ...task, isCompleted: !task.isCompleted })
      });
      if (response.ok) onUpdate();
    } catch (error) {
      console.error('Toggle error:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Delete "${task.title}"?`)) {
      try {
        const response = await fetch(`https://localhost:7234/api/tasks/${task.id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) onDelete(task.id);
      } catch (error) {
        console.error('Delete error:', error);
      }
    }
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '25px',
      boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
      borderLeft: `5px solid ${task.isCompleted ? '#10b981' : '#667eea'}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '20px',
      marginBottom: '20px'
    }}>
      <div style={{flex: 1}}>
        <h3 style={{
          color: '#1f2937',
          marginBottom: '8px',
          fontSize: '1.4em',
          textDecoration: task.isCompleted ? 'line-through' : 'none',
          opacity: task.isCompleted ? 0.7 : 1
        }}>
          {task.title}
        </h3>
        <p style={{color: '#6b7280', marginBottom: '10px'}}>{task.description}</p>
        <small style={{color: '#9ca3af'}}>
          📅 {new Date(task.createdAt).toLocaleDateString()}
        </small>
      </div>
      
      <div style={{display: 'flex', gap: '10px'}}>
        <button 
          onClick={toggleComplete}
          style={{
            padding: '10px 20px',
            background: task.isCompleted ? '#6b7280' : '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            cursor: 'pointer'
          }}
        >
          {task.isCompleted ? '↶ Undo' : '✅ Complete'}
        </button>
        <button 
          onClick={handleDelete}
          style={{
            padding: '10px 20px',
            background: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            cursor: 'pointer'
          }}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
