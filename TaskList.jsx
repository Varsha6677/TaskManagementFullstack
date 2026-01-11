
import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, token, onUpdate, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '60px 40px',
        textAlign: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <div style={{fontSize: '64px', marginBottom: '20px'}}>🎉</div>
        <h2 style={{color: '#6b7280', marginBottom: '10px'}}>No tasks yet!</h2>
        <p style={{color: '#9ca3af'}}>Create your first task above 👆</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{
        background: 'white',
        padding: '25px 30px',
        borderRadius: '20px 20px 0 0',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{color: '#1f2937', margin: 0}}>📋 My Tasks ({tasks.length})</h2>
      </div>
      <div style={{background: '#f9fafb', padding: '30px', borderRadius: '0 0 20px 20px'}}>
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            token={token}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
