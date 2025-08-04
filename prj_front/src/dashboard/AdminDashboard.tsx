import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAuth } from './../context/AuthContext';

function AdminDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen font-sans">
      {/* Sidebar */}
      <nav className="w-64 bg-gray-900 text-white p-6 flex-shrink-0">
        <div className="text-2xl font-bold mb-8 text-blue-400">AdminPanel</div>

        <div className="space-y-4">
          <div>
            <Link 
              to="/dashboard/reservation" 
              className="block text-gray-300 hover:bg-gray-800 hover:text-blue-400 px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Réservations
            </Link>
          </div>

          <div>
            <Link 
              to="/dashboard/voitures" 
              className="block text-gray-300 hover:bg-gray-800 hover:text-blue-400 px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Nos Voitures
            </Link>
          </div>

          <div>
            <Link 
              to="/dashboard/commentaires" 
              className="block text-gray-300 hover:bg-gray-800 hover:text-blue-400 px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Commentaires
            </Link>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center space-x-1 mt-6 text-gray-300 hover:text-blue-400 transition-colors"
          >
            <LogOut size={20} />
            <span>Déconnexion</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow p-8 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminDashboard;
