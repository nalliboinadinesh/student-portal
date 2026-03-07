import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import axios from 'axios';

function SearchStudent() {
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.get(`http://localhost:5000/api/public/student/${pin}`);
      if (response.data) {
        navigate(`/student/${pin}`);
      }
    } catch (err) {
      setError('Student record not found. Please check the PIN and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Search Student</h2>

      <div className="bg-white rounded-2xl shadow-xl p-8">
        <form onSubmit={handleSearch} className="space-y-6">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-lg">
              Enter Student PIN Number
            </label>
            <input
              type="text"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="e.g., 21CS001"
              className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>Note:</strong> Enter the complete student PIN number to view academic details including attendance, marks, and study materials.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SearchStudent;
