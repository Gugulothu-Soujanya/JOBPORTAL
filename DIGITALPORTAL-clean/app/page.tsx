'use client';

import AdminDashboard from '@/components/AdminDashboard';
import LoginPage from '@/components/LoginPage';
import UserDashboard from '@/components/UserDashboard';
import { useEffect, useState } from 'react';

type User = {
  id: string;
  name: string;
  email?: string;
  // add other non-sensitive fields you need in the UI
};

type UserType = 'user' | 'admin';

const LS_KEYS = {
  USER: 'digitalportal_currentUser',
  TYPE: 'digitalportal_userType',
  // prefer unique prefix to avoid collisions
};

export default function Home() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userType, setUserType] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true); // show until localStorage check completes
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Only runs on client because this is a client component
    try {
      const raw = localStorage.getItem(LS_KEYS.USER);
      const type = localStorage.getItem(LS_KEYS.TYPE) as UserType | null;

      if (raw && type) {
        const parsed = JSON.parse(raw) as User;
        // Basic validation
        if (parsed && parsed.id && (type === 'user' || type === 'admin')) {
          setCurrentUser(parsed);
          setUserType(type);
        } else {
          // corrupted or malformed -> clear
          localStorage.removeItem(LS_KEYS.USER);
          localStorage.removeItem(LS_KEYS.TYPE);
        }
      }
    } catch (err) {
      // corrupted storage -> clear and surface a message
      console.error('Failed to parse stored user:', err);
      localStorage.removeItem(LS_KEYS.USER);
      localStorage.removeItem(LS_KEYS.TYPE);
      setError('Saved session was invalid and has been cleared.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLogout = () => {
    setCurrentUser(null);
    setUserType(null);
    localStorage.removeItem(LS_KEYS.USER);
    localStorage.removeItem(LS_KEYS.TYPE);
  };

  const handleLoginSuccess = (user: User, type: UserType) => {
    // consider storing only a token in localStorage and fetching user on page load
    setCurrentUser(user);
    setUserType(type);
    try {
      localStorage.setItem(LS_KEYS.USER, JSON.stringify(user));
      localStorage.setItem(LS_KEYS.TYPE, type);
    } catch (err) {
      console.warn('Could not save session to localStorage', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading…</p>
      </div>
    );
  }

  // If no user, show login page
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {error && (
          <div className="max-w-xl mx-auto p-3 text-sm text-yellow-800 bg-yellow-100 rounded mb-4">
            {error}
          </div>
        )}
        <LoginPage onLoginSuccess={handleLoginSuccess} />
      </div>
    );
  }

  // Authenticated UI
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {userType === 'user' ? (
        <UserDashboard user={currentUser} onLogout={handleLogout} />
      ) : (
        <AdminDashboard user={currentUser} onLogout={handleLogout} />
      )}
    </div>
  );
}
