import { useState, useEffect } from 'react';
import { Search, TrendingUp, Users, Award, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function PublicHome() {
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [statistics, setStatistics] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      setStatsLoading(true);
      const response = await axios.get('https://backend-f3vo.onrender.com/api/public/statistics');
      setStatistics(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    } finally {
      setStatsLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!pin.trim()) return;

    setLoading(true);
    try {
      await axios.get(`https://backend-f3vo.onrender.com/api/public/student/${pin.toUpperCase()}`);
      navigate(`/student/${pin.toUpperCase()}`);
    } catch (error) {
      alert('Student record not found. Please check the PIN and try again.');
    } finally {
      setLoading(false);
    }
  };

  const collegeStats = [
    {
      icon: Users,
      label: 'Total Students',
      value: statsLoading ? '...' : statistics?.totalStudents || '0',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: BookOpen,
      label: 'Active Branches',
      value: statsLoading ? '...' : statistics?.totalBranches || '0',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Award,
      label: 'Average Performance',
      value: statsLoading ? '...' : `${statistics?.averageMarks || '0'}%`,
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: TrendingUp,
      label: 'Attendance Rate',
      value: statsLoading ? '...' : `${statistics?.averageAttendance || '0'}%`,
      color: 'from-orange-500 to-red-500',
    },
  ];

  const branches = statistics?.branchDistribution || [];
  const maxStudents = branches.length > 0 ? Math.max(...branches.map(b => b.count)) : 1;

  return (
    <div className="space-y-8 sm:space-y-12">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-6 sm:p-12 shadow-2xl">
        <div className="relative z-10 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-3 sm:mb-4">
            Student Academic Portal
          </h1>
          <p className="text-base sm:text-xl text-blue-100 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            Search for any student using their PIN number
          </p>

          <div className="max-w-2xl mx-auto px-4">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative bg-white rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden">
                <div className="flex flex-col sm:flex-row items-stretch p-3 sm:p-2 gap-3 sm:gap-2">
                  <div className="flex-1 flex items-center px-3 sm:px-4 min-w-0">
                    <Search className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 mr-2 sm:mr-3 flex-shrink-0" />
                    <input
                      type="text"
                      value={pin}
                      onChange={(e) => setPin(e.target.value.toUpperCase())}
                      placeholder="Enter PIN"
                      className="flex-1 py-2 sm:py-4 text-base sm:text-lg outline-none text-gray-800 placeholder-gray-400 min-w-0"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg sm:rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 shadow-lg"
                  >
                    {loading ? 'Searching...' : 'Search'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6 flex items-center px-4 sm:px-0">
          <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-3 text-blue-400" />
          College Statistics
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-4 sm:px-0">
          {collegeStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300"
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${stat.color} rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4`}>
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <p className="text-blue-200 text-sm font-medium mb-2">{stat.label}</p>
                <p className="text-3xl sm:text-4xl font-bold text-white">{stat.value}</p>
              </div>
            );
          })}
        </div>
      </div>

      {branches.length > 0 && (
        <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-white border-opacity-20 mx-4 sm:mx-0">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6 flex items-center">
            <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-3 text-purple-400" />
            Branch Distribution
          </h2>
          <div className="space-y-3 sm:space-y-4">
            {branches.map((branch, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-medium text-sm sm:text-base">{branch._id}</span>
                  <span className="text-blue-200 font-bold text-sm sm:text-base">{branch.count} students</span>
                </div>
                <div className="h-3 sm:h-4 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000"
                    style={{ width: `${(branch.count / maxStudents) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default PublicHome;
