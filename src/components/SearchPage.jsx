import { useState } from 'react';
import { Search } from 'lucide-react';
import axios from 'axios';

const API_URL = 'https://backend-f3vo.onrender.com/api';

function SearchPage({ setStudentData }) {
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.get(`${API_URL}/public/student/${pin}`);
      setStudentData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Student not found');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            CR Reddy Polytechnic
          </h1>
          <p className="text-xl text-gray-600">Student Information Portal</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Search Student Details
          </h2>

          <form onSubmit={handleSearch} className="space-y-6">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <div>
              <label className="block text-gray-700 text-lg font-semibold mb-3">
                Enter Student PIN Number
              </label>
              <input
                type="text"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="e.g., 21CS001"
                className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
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

          <div className="mt-8 text-center text-gray-600">
            <p className="text-sm">
              Enter your PIN number to view your academic details, attendance, marks, and study materials.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchPage;
