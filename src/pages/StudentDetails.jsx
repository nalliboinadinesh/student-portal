import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, BookOpen, FileText, Bell } from 'lucide-react';
import axios from 'axios';

function Dashboard() {
  const [pin, setPin] = useState('');
  const [branch, setBranch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!pin) return;

    setLoading(true);
    setError('');

    try {
      const response = await axios.get(`http://localhost:5000/api/public/student/${pin}`);
      if (response.data) {
        navigate(`/student/${pin}`);
      }
    } catch (err) {
      setError('Student record not found');
    } finally {
      setLoading(false);
    }
  };

  const resources = [
    {
      icon: BookOpen,
      title: 'Study Notes',
      description: 'Access comprehensive study materials and notes',
      color: 'bg-blue-500',
      link: '/study-notes'
    },
    {
      icon: FileText,
      title: 'Question Papers',
      description: 'Download previous year question papers',
      color: 'bg-green-500',
      link: '/question-papers'
    },
    {
      icon: Bell,
      title: 'Announcements',
      description: 'Stay updated with latest announcements',
      color: 'bg-orange-500',
      link: '/announcements'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome to Student Portal</h2>
        <p className="text-gray-600">Search for student information using PIN number</p>
      </div>

      {/* Search Student Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <div className="flex items-center mb-6">
          <Search className="w-8 h-8 text-blue-600 mr-3" />
          <div>
            <h3 className="text-2xl font-bold text-gray-800">Search Student</h3>
            <p className="text-gray-600">Enter PIN to view student details</p>
          </div>
        </div>

        <form onSubmit={handleSearch} className="space-y-4">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Student PIN *
              </label>
              <input
                type="text"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter Student PIN (e.g., 21CS001)"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Branch (Optional)
              </label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Branches</option>
                <option value="CSE">Computer Science & Engineering</option>
                <option value="ECE">Electronics & Communication</option>
                <option value="EEE">Electrical & Electronics</option>
                <option value="MECH">Mechanical Engineering</option>
                <option value="CIVIL">Civil Engineering</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition duration-200 font-semibold text-lg flex items-center justify-center disabled:opacity-50"
          >
            {loading ? (
              'Searching...'
            ) : (
              <>
                <Search className="w-6 h-6 mr-2" />
                Search Student
              </>
            )}
          </button>
        </form>
      </div>

      {/* Academic Resources */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Academic Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <div
                key={index}
                onClick={() => navigate(resource.link)}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition cursor-pointer transform hover:-translate-y-1"
              >
                <div className={`${resource.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">{resource.title}</h4>
                <p className="text-gray-600 mb-4">{resource.description}</p>
                <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center">
                  View More →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
