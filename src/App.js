import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import AddPersonnel from './pages/AddPersonnel';
import Navbar from './pages/Navbar';
import UserControl from './pages/UserControl';

const PrivateRoute = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem('admin_token');
  return isAuthenticated ? (
    <>
      <Navbar />
      {children}
    </>
  ) : (
    <Navigate to="/login" />
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route 
            path="/" 
            element={<PrivateRoute><Dashboard /></PrivateRoute>} 
          />
          <Route 
            path="/profile" 
            element={<PrivateRoute><Profile /></PrivateRoute>} 
          />
          <Route 
            path="/add-personnel" 
            element={<PrivateRoute><AddPersonnel /></PrivateRoute>} 
          />
          <Route 
            path="/user-control" 
            element={<PrivateRoute><UserControl /></PrivateRoute>} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
