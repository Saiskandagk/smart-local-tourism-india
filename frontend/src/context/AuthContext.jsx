import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/client';
import { fetchFavorites, toggleFavorite as toggleFavService } from '../api/services';

const AuthContext = createContext(null);

const DEMO_USERS = [
  {
    id: 1,
    fullName: 'Aarav Sharma',
    email: 'aarav@india.in',
    password: 'password123',
    phone: '+91 98450 11223',
    city: 'Bengaluru',
    role: 'USER',
  },
  {
    id: 2,
    fullName: 'Portal Admin',
    email: 'admin@smartlocal.in',
    password: 'admin123',
    phone: '+91 11 2345 6789',
    city: 'New Delhi',
    role: 'ADMIN',
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('slt_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    if (user?.id) {
      fetchFavorites(user.id).then(setFavoriteIds);
    } else {
      setFavoriteIds([]);
    }
  }, [user?.id]);

  const saveSession = (authData) => {
    const userObj = {
      id: authData.id,
      fullName: authData.fullName,
      email: authData.email,
      phone: authData.phone || '',
      city: authData.city || 'New Delhi',
      role: authData.role || 'USER',
    };
    if (authData.token) {
      localStorage.setItem('slt_token', authData.token);
    }
    localStorage.setItem('slt_user', JSON.stringify(userObj));
    setUser(userObj);
    return userObj;
  };

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      return saveSession(data);
    } catch (err) {
      if (err.response && err.response.status < 500) {
        throw new Error(err.response.data?.error || 'Invalid email or password.');
      }
      const localUsers = JSON.parse(localStorage.getItem('slt_local_users') || '[]');
      const allUsers = [...DEMO_USERS, ...localUsers];
      const match = allUsers.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
      );
      if (!match) {
        throw new Error('Invalid email or password.');
      }
      return saveSession({ ...match, token: 'demo-preview-token' });
    }
  };

  const register = async (form) => {
    try {
      const { data } = await api.post('/auth/register', form);
      return saveSession(data);
    } catch (err) {
      if (err.response && err.response.status < 500) {
        throw new Error(err.response.data?.error || 'Registration failed.');
      }
      const localUsers = JSON.parse(localStorage.getItem('slt_local_users') || '[]');
      const exists = [...DEMO_USERS, ...localUsers].some(
        (u) => u.email.toLowerCase() === form.email.trim().toLowerCase()
      );
      if (exists) {
        throw new Error('An account with this email already exists.');
      }
      const newUser = {
        id: Date.now(),
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        phone: form.phone || '',
        city: form.city || 'New Delhi',
        role: 'USER',
      };
      localStorage.setItem('slt_local_users', JSON.stringify([...localUsers, newUser]));
      return saveSession({ ...newUser, token: 'demo-preview-token' });
    }
  };

  const forgotPassword = async (email, newPassword) => {
    try {
      const { data } = await api.post('/auth/forgot-password', { email, newPassword });
      return data;
    } catch (err) {
      if (err.response && err.response.status < 500) {
        throw new Error(err.response.data?.error || 'Could not reset password.');
      }
      const localUsers = JSON.parse(localStorage.getItem('slt_local_users') || '[]');
      const idx = localUsers.findIndex((u) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (idx === -1 && !DEMO_USERS.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
        throw new Error('No account registered with this email.');
      }
      if (idx !== -1) {
        localUsers[idx].password = newPassword;
        localStorage.setItem('slt_local_users', JSON.stringify(localUsers));
      }
      return { message: 'Password updated successfully! You can now sign in.' };
    }
  };

  const updateProfile = async (updates) => {
    try {
      const { data } = await api.put('/auth/profile', updates);
      return saveSession({ ...data, token: localStorage.getItem('slt_token') });
    } catch {
      const merged = { ...user, ...updates };
      localStorage.setItem('slt_user', JSON.stringify(merged));
      setUser(merged);
      return merged;
    }
  };

  const toggleFavorite = async (destinationId) => {
    if (!user) return null;
    const isFav = favoriteIds.includes(destinationId);
    const saved = await toggleFavService(destinationId, isFav, user.id);
    setFavoriteIds((prev) =>
      saved ? [...new Set([...prev, destinationId])] : prev.filter((id) => id !== destinationId)
    );
    return saved;
  };

  const logout = () => {
    localStorage.removeItem('slt_token');
    localStorage.removeItem('slt_user');
    setUser(null);
    setFavoriteIds([]);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        favoriteIds,
        login,
        register,
        forgotPassword,
        updateProfile,
        toggleFavorite,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
