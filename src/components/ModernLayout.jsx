import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, BookOpen, TrendingUp, Award, 
  FileText, Package, Bell, User, LogOut, Menu, X
} from 'lucide-react';
import { useState } from 'react';

function ModernLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/subjects', icon: BookOpen, label: 'Subjects' },
    { path: '/attendance', icon: TrendingUp, label: 'Attendance' },
    { path: '/marks', icon: Award, label: 'Marks' },
    { path: '/assignments', icon: FileText, label: 'Assignments' },
    { path: '/materials', icon: Package, label: 'Materials' },
    { path: '/announcements', icon: Bell, label: 'Announcements' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  const handleLogout = () => {
    // Add logout logic here
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 overflow-hidden">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg text-white"
      >
        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-40 w-72 bg-gradient-to-b from-slate-900 via-blue-900 to-indigo-900 border-r border-white border-opacity-10 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-white border-opacity-10">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 blur-lg opacity-50 rounded-xl" />
              <div className="relative w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-2xl">
                <span className="text-blue-900 font-bold text-2xl">CR</span>
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">CR Reddy</h1>
              <p className="text-xs text-blue-200">Polytechnic</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-4 flex-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`group flex items-center px-4 py-3 mb-2 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/50'
                    : 'text-blue-100 hover:bg-white hover:bg-opacity-10'
                }`}
              >
                <div className={`p-2 rounded-lg mr-3 ${
                  isActive ? 'bg-white bg-opacity-20' : 'bg-transparent group-hover:bg-white group-hover:bg-opacity-10'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-medium">{item.label}</span>
                
                {isActive && (
                  <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-white border-opacity-10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 rounded-xl text-red-300 hover:bg-red-500 hover:bg-opacity-20 transition-all duration-200 group"
          >
            <div className="p-2 rounded-lg mr-3 bg-transparent group-hover:bg-red-500 group-hover:bg-opacity-20">
              <LogOut className="w-5 h-5" />
            </div>
            <span className="font-medium">Logout</span>
          </button>
          
          <p className="text-xs text-blue-300 text-center mt-4">
            © 2024 CR Reddy Polytechnic
          </p>
        </div>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white bg-opacity-10 backdrop-blur-md border-b border-white border-opacity-10 shadow-lg">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Sir C.R. Reddy Polytechnic
                </h1>
                <p className="text-blue-200 text-sm mt-1">
                  Student Information System
                </p>
              </div>
              
              {/* Quick Actions */}
              <div className="flex items-center space-x-4">
                <button className="relative p-3 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition">
                  <Bell className="w-5 h-5 text-white" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                </button>
                
                <div className="flex items-center space-x-3 px-4 py-2 bg-white bg-opacity-10 rounded-xl">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="hidden md:block">
                    <p className="text-sm font-semibold text-white">Student</p>
                    <p className="text-xs text-blue-200">22CRP101</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area with Scroll */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export default ModernLayout;
