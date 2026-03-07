import { useState, useEffect } from 'react';
import { BookOpen, Download, Filter } from 'lucide-react';
import axios from 'axios';

function StudyNotes() {
  const [materials, setMaterials] = useState([]);
  const [filteredMaterials, setFilteredMaterials] = useState([]);
  const [branches, setBranches] = useState([]);
  const [regulations, setRegulations] = useState([]);
  const [filters, setFilters] = useState({
    branch: '',
    regulation: '',
    semester: '',
    subject: ''
  });

  useEffect(() => {
    fetchMaterials();
    fetchBranches();
    fetchRegulations();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, materials]);

  const fetchMaterials = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/materials');
      // Handle both array response and object with materials property
      const materialsData = Array.isArray(response.data) ? response.data : (response.data.materials || []);
      setMaterials(materialsData);
      setFilteredMaterials(materialsData);
    } catch (error) {
      console.error('Error fetching materials:', error);
      setMaterials([]);
      setFilteredMaterials([]);
    }
  };

  const fetchBranches = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/branches');
      setBranches(response.data);
    } catch (error) {
      console.error('Error fetching branches:', error);
    }
  };

  const fetchRegulations = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/regulations');
      setRegulations(response.data);
    } catch (error) {
      console.error('Error fetching regulations:', error);
    }
  };

  const applyFilters = () => {
    let filtered = materials;

    if (filters.branch) {
      filtered = filtered.filter(m => m.branch === filters.branch);
    }
    if (filters.regulation) {
      filtered = filtered.filter(m => m.regulation === filters.regulation);
    }
    if (filters.semester) {
      filtered = filtered.filter(m => m.semester === parseInt(filters.semester));
    }
    if (filters.subject) {
      filtered = filtered.filter(m => m.subject.toLowerCase().includes(filters.subject.toLowerCase()));
    }

    setFilteredMaterials(filtered);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center mb-8">
        <BookOpen className="w-10 h-10 text-blue-600 mr-3" />
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Study Notes</h2>
          <p className="text-gray-600">Download study materials and notes</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
        <div className="flex items-center mb-4">
          <Filter className="w-5 h-5 text-gray-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-800">Filter Materials</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select
            value={filters.branch}
            onChange={(e) => setFilters({ ...filters, branch: e.target.value })}
            className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Branches</option>
            {branches.map((branch) => (
              <option key={branch._id} value={branch.code}>{branch.name}</option>
            ))}
          </select>

          <select
            value={filters.regulation}
            onChange={(e) => setFilters({ ...filters, regulation: e.target.value })}
            className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Regulations</option>
            {regulations.map((reg) => (
              <option key={reg._id} value={reg.name}>{reg.name}</option>
            ))}
          </select>

          <select
            value={filters.semester}
            onChange={(e) => setFilters({ ...filters, semester: e.target.value })}
            className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Semesters</option>
            {[1, 3, 4, 5, 6].map((sem) => (
              <option key={sem} value={sem}>Semester {sem}</option>
            ))}
          </select>

          <input
            type="text"
            value={filters.subject}
            onChange={(e) => setFilters({ ...filters, subject: e.target.value })}
            placeholder="Search by subject..."
            className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMaterials.map((material) => (
          <div key={material._id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-xs bg-gray-200 px-2 py-1 rounded">{material.fileType}</span>
            </div>
            <h3 className="font-bold text-lg mb-2 text-gray-800">{material.title}</h3>
            <div className="space-y-1 mb-4">
              <p className="text-sm text-gray-600">Branch: {material.branch}</p>
              <p className="text-sm text-gray-600">Regulation: {material.regulation}</p>
              <p className="text-sm text-gray-600">Semester: {material.semester}</p>
              <p className="text-sm text-gray-600">Subject: {material.subject}</p>
            </div>
            <a
              href={`http://localhost:5000/${material.filePath}`}
              download
              className="flex items-center justify-center bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </a>
          </div>
        ))}
      </div>

      {filteredMaterials.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No study materials found matching your filters.</p>
        </div>
      )}
    </div>
  );
}

export default StudyNotes;
