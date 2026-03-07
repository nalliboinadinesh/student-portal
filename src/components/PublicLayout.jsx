import { Link, useLocation } from 'react-router-dom';
import { Home, Info } from 'lucide-react';

function PublicLayout({ children }) {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/about', icon: Info, label: 'About College' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Navigation Bar */}
      <nav className="bg-white bg-opacity-10 backdrop-blur-md border-b border-white border-opacity-10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 blur-lg opacity-50 rounded-xl group-hover:opacity-75 transition-opacity" />
                <div className="relative w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-blue-900 font-bold text-xl">CR</span>
                </div>
              </div>
              <div>
                <h1 className="text-white font-bold text-lg">CR Reddy Polytechnic</h1>
                <p className="text-blue-200 text-xs">Student Portal</p>
              </div>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center px-4 py-2 rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-white bg-opacity-20 text-white shadow-lg'
                        : 'text-blue-200 hover:bg-white hover:bg-opacity-10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-2" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white bg-opacity-5 backdrop-blur-sm border-t border-white border-opacity-10 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-3">CR Reddy Polytechnic</h3>
              <p className="text-blue-200 text-sm">
                Student Academic Visualization Portal - View comprehensive academic performance data and analytics
              </p>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-3">Quick Links</h3>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-blue-200 hover:text-white text-sm transition">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-3">Contact</h3>
              <p className="text-blue-200 text-sm mb-2">
                📧 info@crreddy.edu.in
              </p>
              <p className="text-blue-200 text-sm mb-2">
                📞 +91 1234567890
              </p>
              <p className="text-blue-200 text-sm">
                📍 Eluru, Andhra Pradesh
              </p>
            </div>
          </div>

          <div className="border-t border-white border-opacity-10 mt-8 pt-6 text-center">
            <p className="text-blue-300 text-sm">
              © 2024 Sir C.R. Reddy Polytechnic. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PublicLayout;
