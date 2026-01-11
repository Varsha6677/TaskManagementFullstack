
import React, { useState, useEffect } from 'react';
 import Header from './Components/Header';

import LoginForm from './Components/LoginForm';     
import TaskForm from './Components/TaskForm';       
import TaskList from './Components/TaskList'; 
   

function App() {
  const [token, setToken] = useState('');
  const [user, setUser] = useState('');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  // READ: Fetch tasks from backend
  const fetchTasks = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const response = await fetch('/api/tasks', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setTasks(data);
      }
    } catch (error) {
      console.error('Fetch tasks error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (newToken, userName) => {
    setToken(newToken);
    setUser(userName);
    localStorage.setItem('token', newToken);
  };

  const handleLogout = () => {
    setToken('');
    setUser('');
    setTasks([]);
    localStorage.removeItem('token');
  };

  const handleTaskRefresh = () => fetchTasks();
  const handleTaskDelete = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // ✅ FIXED: Load saved token on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  // ✅ FIXED: Fetch tasks when token exists
  useEffect(() => {
    if (token) {
      fetchTasks();
    }
  }, [token]);

  return (
    <div style={{
      padding: '40px', 
      fontFamily: 'Arial', 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)'
    }}>
      <div style={{maxWidth: '1200px', margin: '0 auto'}}>
        <Header user={user} onLogout={handleLogout} />
        
        <main style={{marginTop: '40px'}}>
          {!token ? (
            <LoginForm onLogin={handleLogin} />
          ) : (
            <div>
              {loading ? (
                <div style={{
                  background: 'white',
                  padding: '60px',
                  borderRadius: '20px',
                  textAlign: 'center',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}>
                  <div style={{fontSize: '48px', marginBottom: '20px'}}>⏳</div>
                  <h2 style={{color: '#6b7280'}}>Loading tasks...</h2>
                </div>
              ) : (
                <>
                  <TaskForm token={token} onTaskAdded={handleTaskRefresh} />
                  <TaskList
                    tasks={tasks}
                    token={token}
                    onUpdate={handleTaskRefresh}
                    onDelete={handleTaskDelete}
                  />
                </>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;

