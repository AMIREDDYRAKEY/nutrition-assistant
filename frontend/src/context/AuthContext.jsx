import { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, registerUser, getProfile } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('nutriguide_dark') === 'true';
  });

  useEffect(() => {
    const token = localStorage.getItem('nutriguide_token');
    if (token) {
      getProfile()
        .then((res) => setUser(res))
        .catch(() => {
          localStorage.removeItem('nutriguide_token');
          localStorage.removeItem('nutriguide_user');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('nutriguide_dark', darkMode);
  }, [darkMode]);

  const login = async (email, password) => {
    const res = await loginUser({ email, password });
    localStorage.setItem('nutriguide_token', res.token);
    setUser(res);
    return res;
  };

  const register = async (data) => {
    const res = await registerUser(data);
    localStorage.setItem('nutriguide_token', res.token);
    setUser(res);
    return res;
  };

  const logout = () => {
    localStorage.removeItem('nutriguide_token');
    localStorage.removeItem('nutriguide_user');
    setUser(null);
  };

  const updateUser = (updatedData) => {
    setUser((prev) => ({ ...prev, ...updatedData }));
  };

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser, darkMode, toggleDarkMode }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
