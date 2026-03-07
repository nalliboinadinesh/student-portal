import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Bell, Info } from 'lucide-react';

function Layout({ children }) {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/search', icon: Search, label: 'Search Student' },
    { path: '/announcements', icon: Bell, label: 'Announcements' },
    { path: '/about', icon: Info, label: 'About' },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 text-white flex-shrink-0">
        <div className="p-6 border-b border-blue-700">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
              <span className="text-blue-900 font-bold text-xl">CR</span>
            </div>
            <div>
              <h1 className="text-lg font-bold">CR Reddy</h1>
              <p className="text-xs text-blue-200">Polytechnic</p>
            </div>
          </div>
        </div>

        <nav className="mt-6 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 mb-2 rounded-lg transition ${
                  isActive
                    ? 'bg-blue-700 text-white shadow-lg'
                    : 'text-blue-100 hover:bg-blue-800'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-64 p-4 border-t border-blue-700">
          <p className="text-xs text-blue-200 text-center">
            © 2024 CR Reddy Polytechnic
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
          <div className="px-8 py-6">
            <h1 className="text-2xl font-bold">
              Sir C.R. Reddy Polytechnic – Student Information System
            </h1>
            <p className="text-blue-100 text-sm mt-1">
              Access your academic information and resources
            </p>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
