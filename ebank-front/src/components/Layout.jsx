import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Settings, CreditCard, Users, Home, ArrowRight } from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout, hasRole } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-primary-600">eBank</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">
                  <User className="w-4 h-4 inline mr-2" />
                  {user?.username}
                </span>
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary-100 text-primary-800">
                  {user?.role?.replace('_', ' ')}
                </span>
                <button
                  onClick={handleLogout}
                  className="btn btn-secondary flex items-center"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Déconnexion
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Sidebar */}
      <div className="flex">
        <aside className="w-64 bg-white shadow-md min-h-screen">
          <nav className="mt-8">
            <div className="px-4 space-y-2">
              {hasRole('CLIENT') && (
                <>
                  <Link
                    to="/client/dashboard"
                    className="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100"
                  >
                    <Home className="w-5 h-5 mr-3" />
                    Tableau de bord
                  </Link>
                  <Link
                    to="/client/transfer"
                    className="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100"
                  >
                    <ArrowRight className="w-5 h-5 mr-3" />
                    Nouveau virement
                  </Link>
                </>
              )}

              {hasRole('AGENT_GUICHET') && (
                <>
                  <Link
                    to="/admin/clients"
                    className="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100"
                  >
                    <Users className="w-5 h-5 mr-3" />
                    Gestion des clients
                  </Link>
                  <Link
                    to="/admin/accounts"
                    className="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100"
                  >
                    <CreditCard className="w-5 h-5 mr-3" />
                    Gestion des comptes
                  </Link>
                </>
              )}

              <Link
                to="/change-password"
                className="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100"
              >
                <Settings className="w-5 h-5 mr-3" />
                Changer mot de passe
              </Link>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
