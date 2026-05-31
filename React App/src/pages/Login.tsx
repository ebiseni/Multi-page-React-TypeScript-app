import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [role, setRole] = useState<'Admin' | 'Editor' | 'Viewer'>('Viewer');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      alert('Please enter a username');
      return;
    }
    login(username, role as 'Admin' | 'Editor' | 'Viewer ');
    navigate('/dashboard');
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh', 
      backgroundColor: '#121212', 
      color: '#ffffff',
      fontFamily: 'sans-serif'
    }}>
      <div style={{ 
        backgroundColor: '#1e1e1e', 
        padding: '40px', 
        borderRadius: '12px', 
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)', 
        width: '100%', 
        maxWidth: '400px' 
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px', color: '#3b82f6' }}>Account Login</h2>
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#aaa' }}>Username</label>
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              placeholder="Enter your name"
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '6px', 
                border: '1px solid #333', 
                backgroundColor: '#2a2a2a', 
                color: '#fff',
                boxSizing: 'border-box'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#aaa' }}>Select Workspace Role</label>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value as any)}
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '6px', 
                border: '1px solid #333', 
                backgroundColor: '#2a2a2a', 
                color: '#fff',
                boxSizing: 'border-box'
              }}
            >
              <option value="Viewer">Viewer (Read-Only)</option>
              <option value="Editor">Editor (Write Access)</option>
              <option value="Admin">Admin (Full Control)</option>
            </select>
          </div>

          <button 
            type="submit"
            style={{ 
              width: '100%', 
              padding: '12px', 
              borderRadius: '6px', 
              border: 'none', 
              backgroundColor: '#3b82f6', 
              color: '#fff', 
              fontWeight: 'bold', 
              cursor: 'pointer' 
            }}
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}