import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, BookOpen, TrendingUp, Award, ArrowLeft } from 'lucide-react';
import axios from 'axios';

function StudentVisualization() {
  const { pin } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attendanceData, setAttendanceData] = useState(null);
  const [marksData, setMarksData] = useState([]);

  useEffect(() => {
    fetchStudentData();
  }, [pin]);

  const fetchStudentData = async () => {
    try {
      setLoading(true);
      setError('');

      const studentResponse = await axios.get(`https://backend-f3vo.onrender.com/api/public/student/${pin}`);
      setStudent(studentResponse.data);

      try {
        const attendanceResponse = await axios.get(`https://backend-f3vo.onrender.com/api/public/attendance/${pin}`);
        setAttendanceData(attendanceResponse.data);
      } catch (err) {
        console.log('No attendance data found');
        setAttendanceData(null);
      }

      try {
        const marksResponse = await axios.get(`https://backend-f3vo.onrender.com/api/public/marks/${pin}`);
        setMarksData(marksResponse.data);
      } catch (err) {
        console.log('No marks data found');
        setMarksData([]);
      }

      setLoading(false);
    } catch (err) {
      setError('Student record not found. Please check the PIN and try again.');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white text-xl">Loading student data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto mt-20">
        <div className="bg-red-500 bg-opacity-20 backdrop-blur-md border border-red-500 border-opacity-50 rounded-2xl p-8 text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-white mb-2">Student Not Found</h2>
          <p className="text-red-200 mb-6">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-white text-red-600 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            Back to Search
          </button>
        </div>
      </div>
    );
  }

  const attendancePercentage = attendanceData?.percentage || 0;
  const absentPercentage = 100 - attendancePercentage;

  let totalAttended = 0;
  let totalClasses = 0;
  
  if (attendanceData?.semesters && attendanceData.semesters.length > 0) {
    attendanceData.semesters.forEach(sem => {
      totalAttended += parseFloat(sem.classesAttended) || 0;
      totalClasses += parseFloat(sem.totalClasses) || 0;
    });
  }

  const marksBySemester = {};
  marksData.forEach(mark => {
    const semester = mark.semester;
    if (semester && semester !== 'N/A') {
      if (!marksBySemester[semester]) {
        marksBySemester[semester] = [];
      }
      marksBySemester[semester].push({
        subject: mark.subject,
        marks: mark.semesterMarks || mark.internalMarks || 0,
        grade: mark.grade || '-',
      });
    }
  });

  const sortedSemesters = Object.keys(marksBySemester).sort((a, b) => parseInt(a) - parseInt(b));

  const validMarks = marksData.filter(m => m.semester && m.semester !== 'N/A');
  const allMarks = validMarks.map(m => m.semesterMarks || m.internalMarks || 0);
  const avgMarks = allMarks.length > 0
    ? (allMarks.reduce((sum, mark) => sum + mark, 0) / allMarks.length).toFixed(1)
    : '0';

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/')}
        className="flex items-center text-blue-300 hover:text-white transition"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Search
      </button>

      <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <User className="w-6 h-6 mr-3 text-blue-400" />
          Student Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white bg-opacity-5 rounded-xl p-4">
            <p className="text-blue-300 text-sm mb-1">Name</p>
            <p className="text-white font-semibold text-lg">{student.name}</p>
          </div>
          <div className="bg-white bg-opacity-5 rounded-xl p-4">
            <p className="text-blue-300 text-sm mb-1">PIN Number</p>
            <p className="text-white font-semibold text-lg">{student.pin}</p>
          </div>
          <div className="bg-white bg-opacity-5 rounded-xl p-4">
            <p className="text-blue-300 text-sm mb-1">Branch</p>
            <p className="text-white font-semibold text-lg">{student.branch}</p>
          </div>
          <div className="bg-white bg-opacity-5 rounded-xl p-4">
            <p className="text-blue-300 text-sm mb-1">Semester</p>
            <p className="text-white font-semibold text-lg">{student.semester}</p>
          </div>
          <div className="bg-white bg-opacity-5 rounded-xl p-4">
            <p className="text-blue-300 text-sm mb-1">Regulation</p>
            <p className="text-white font-semibold text-lg">{student.regulation}</p>
          </div>
          {student.phone && (
            <div className="bg-white bg-opacity-5 rounded-xl p-4">
              <p className="text-blue-300 text-sm mb-1">Phone</p>
              <p className="text-white font-semibold text-lg">{student.phone}</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-3 text-green-400" />
            Attendance Records
          </h2>

          {attendanceData?.semesters && attendanceData.semesters.length > 0 ? (
            <div className="space-y-3">
              {attendanceData.semesters.map((sem, index) => (
                <div key={index} className="bg-white bg-opacity-5 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-semibold">Semester {sem.semester}</span>
                    <span className="text-green-400 font-bold">{sem.attendancePercentage}%</span>
                  </div>
                  <div className="flex justify-between text-sm text-blue-200">
                    <span>Attended: {sem.classesAttended}</span>
                    <span>Total: {sem.totalClasses}</span>
                  </div>
                  <div className="mt-2 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full"
                      style={{ width: `${sem.attendancePercentage}%` }}
                    />
                  </div>
                </div>
              ))}
              <div className="bg-blue-500 bg-opacity-20 rounded-xl p-4 border border-blue-500 border-opacity-30">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold">Overall Attendance</span>
                  <span className="text-3xl font-bold text-white">{attendancePercentage.toFixed(1)}%</span>
                </div>
                <p className="text-blue-200 text-sm mt-1">{totalAttended} / {totalClasses} classes</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <TrendingUp className="w-16 h-16 text-blue-300 mx-auto mb-4 opacity-50" />
              <p className="text-blue-200">No attendance data available</p>
            </div>
          )}
        </div>

        <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Award className="w-6 h-6 mr-3 text-purple-400" />
            Academic Performance
          </h2>

          {sortedSemesters.length > 0 ? (
            <div className="space-y-4">
              {sortedSemesters.map((semester, semIndex) => {
                const semesterMarks = marksBySemester[semester];
                const semesterAvg = (semesterMarks.reduce((sum, item) => sum + item.marks, 0) / semesterMarks.length).toFixed(1);
                
                return (
                  <div key={semIndex} className="bg-white bg-opacity-5 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-lg font-bold text-blue-300">Semester {semester}</h3>
                      <span className="text-purple-400 font-bold">{semesterAvg}%</span>
                    </div>
                    
                    <div className="space-y-2">
                      {semesterMarks.map((item, index) => (
                        <div key={index} className="flex justify-between items-center text-sm">
                          <span className="text-white">{item.subject}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-purple-300 font-bold">{item.marks}</span>
                            <span className="text-green-400 font-bold">{item.grade}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
              
              <div className="bg-purple-500 bg-opacity-20 rounded-xl p-4 border border-purple-500 border-opacity-30">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold">Overall Average</span>
                  <span className="text-3xl font-bold text-purple-300">{avgMarks}%</span>
                </div>
                <p className="text-purple-200 text-sm mt-1">Across {validMarks.length} subjects</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-blue-300 mx-auto mb-4 opacity-50" />
              <p className="text-blue-200">No marks data available</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 border border-white border-opacity-20">
        <h2 className="text-2xl font-bold text-white mb-6">Performance Summary</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-500 bg-opacity-20 rounded-xl p-6 border border-blue-500 border-opacity-30">
            <TrendingUp className="w-8 h-8 text-blue-400 mb-3" />
            <p className="text-blue-200 text-sm mb-1">Overall Attendance</p>
            <p className="text-3xl font-bold text-white">{attendancePercentage.toFixed(1)}%</p>
            <p className="text-blue-300 text-xs mt-2">{totalAttended} / {totalClasses} classes</p>
          </div>

          <div className="bg-purple-500 bg-opacity-20 rounded-xl p-6 border border-purple-500 border-opacity-30">
            <Award className="w-8 h-8 text-purple-400 mb-3" />
            <p className="text-purple-200 text-sm mb-1">Average Marks</p>
            <p className="text-3xl font-bold text-white">{avgMarks}%</p>
            <p className="text-purple-300 text-xs mt-2">Across {validMarks.length} subjects</p>
          </div>

          <div className="bg-green-500 bg-opacity-20 rounded-xl p-6 border border-green-500 border-opacity-30">
            <BookOpen className="w-8 h-8 text-green-400 mb-3" />
            <p className="text-green-200 text-sm mb-1">Total Subjects</p>
            <p className="text-3xl font-bold text-white">{validMarks.length}</p>
            <p className="text-green-300 text-xs mt-2">{sortedSemesters.length} semester(s)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentVisualization;
