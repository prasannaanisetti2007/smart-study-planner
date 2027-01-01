import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './AuthPage.jsx';
import Dashboard from './Dashboard.jsx';
import SessionForm from './SessionForm.jsx';
import './style.css';

const Private = ({ children }) => localStorage.getItem('token') ? children : <Navigate to="/login" />;

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<AuthPage key="login" />} />
      <Route path="/register" element={<AuthPage key="register" register />} />
      <Route path="/" element={<Private><Dashboard /></Private>} />
      <Route path="/add" element={<Private><SessionForm /></Private>} />
      <Route path="/edit/:id" element={<Private><SessionForm /></Private>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </BrowserRouter>
);
