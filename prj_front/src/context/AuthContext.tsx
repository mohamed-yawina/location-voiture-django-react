import {
  createContext, useContext, ReactNode, useState, useEffect, useCallback
} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  address?: string;
  usertype?: boolean; 
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const navigate = useNavigate();

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    navigate('/login');
  }, [navigate]);

  const fetchUserProfile = useCallback(async (token: string) => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/userinfo/', {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = response.data;
      setUser({
         id: data.user_id,              // au lieu de data.id
        first_name: data.prenom,       // au lieu de data.first_name
        last_name: data.nom,   
        email: data.email,
        phone: data.phone || '',
        address: data.address || '',
         usertype: data.usertype
      });
    } catch (error) {
      console.error('Échec de la récupération du profil', error);
      logout(); // Expire la session si le token est invalide
    }
  }, [logout]);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      fetchUserProfile(storedToken);
    }
  }, [fetchUserProfile]);

  const login = async (username: string, password: string): Promise<User | undefined> => {
  try {
    const response = await axios.post('http://127.0.0.1:8000/api/token/', {
      username,
      password,
    });

    const { access } = response.data;
    if (!access) throw new Error('Token manquant');

    localStorage.setItem('token', access);
    setToken(access);

    // Appel de fetchUserProfile, mais il ne retourne rien actuellement
    const profileResponse = await axios.get('http://127.0.0.1:8000/api/userinfo/', {
      headers: { Authorization: `Bearer ${access}` },
    });

    const data = profileResponse.data;

    const userData: User = {
      id: data.user_id,
      first_name: data.prenom,
      last_name: data.nom,
      email: data.email,
      phone: data.phone || '',
      address: data.address || '',
      usertype: data.usertype,
    };

    setUser(userData);

    return userData; // ← retourne les données utilisateur
  } catch (error) {
    console.error('Erreur de connexion :', error);
    throw error;
  }
};


  return (
    <AuthContext.Provider value={{
      user,
      token,
      isAuthenticated: !!token,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
