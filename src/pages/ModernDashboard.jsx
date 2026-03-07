import { useState, useEffect } from 'react';
import { 
  BookOpen, TrendingUp, Calendar, Award, Bell, 
  FileText, Clock, CheckCircle, AlertCircle, User
} from 'lucide-react';

function ModernDashboard() {
  const [counters, setCounters] = useState({
    attendance: 0,
    avgMarks: 0,
    subjects: 0,
    assignments: 0,
  });

  // Mock student data - replace with actual API call
  const studentData = {
    name: 'Rajesh Kumar',
    rollNumber: '22CRP101',
    branch: 'Computer Science',
    semester: 4,
    attendance: 87.5,
    avgMarks: 82.3,
    totalSubjects: 6,
    pendingAssignments: 3,
  };

  // Animated counter effect
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const targets = {
      attendance: studentData.attendance,
      avgMarks: studentData.avgMarks,
      subjects: studentData.totalSubjects,
      assignments: studentData.pendingAssignments,
    };

    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCounters({
        attendance: (targets.attendance * step) / steps,
        avgMarks: (targets.avgMarks * step) / steps,
        subjects: Math.floor((targets.subjects * step) / steps),
        assignments: Math.floor((targets.assignments * step) / steps),
      });

      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      icon: TrendingUp,
      label: 'Attendance',
      value: `${counters.attendance.toFixed(1)}%`,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      icon: Award,
      label: 'Average Marks',
      value: `${counters.avgMarks.toFixed(1)}%`,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
    {
      icon: BookOpen,
      label: 'Total Subjects',
      value: counters.subjects,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      icon: FileText,
      label: 'Pending Tasks',
      value: counters.assignments,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
    },
  ];

  const recentAnnouncements = [
    {
      title: 'Mid-Term Examinations Schedule',
      date: '2024-03-15',
      type: 'exam',
    },
    {
      title: 'Workshop on AI & Machine Learning',
      date: '2024-03-18',
      type: 'event',
    },
    {
      title: 'Library Books Return Reminder',
      date: '2024-03-20',
      type: 'reminder',
    },
  ];

  const recentMaterials = [
    {
      subject: 'Data Structures',
      title: 'Unit 3 - Trees and Graphs',
      uploadedBy: 'Prof. Sharma',
      date: '2024-03-14',
    },
    {
      subject: 'DBMS',
      title: 'SQL Queries Practice Set',
      uploadedBy: 'Prof. Reddy',
      date: '2024-03-13',
    },
  ];

  const assignments = [
    {
      subject: 'Web Development',
      title: 'Create Responsive Portfolio',
      dueDate: '2024-03-25',
      status: 'pending',
    },
    {
      subject: 'Data Structures',
      title: 'Implement Binary Search Tree',
      dueDate: '2024-03-22',
      status: 'pending',
    },
    {
      subject: 'DBMS',
      title: 'Database Design Project',
      dueDate: '2024-03-28',
      status: 'submitted',
    },
  ];

  const subjectMarks = [
    { subject: 'Web Dev', marks: 85 },
    { subject: 'DSA', marks: 78 },
    { subject: 'DBMS', marks: 92 },
    { subject: 'OS', marks: 80 },
    { subject: 'Java', marks: 88 },
    { subject: 'Networks', marks: 75 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Student Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-white opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>
        
        <div className="relative flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
              <User className="w-8 h-8 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{studentData.name}</h2>
              <div className="flex items-center space-x-4 mt-1 text-blue-100">
                <span className="flex items-center">
                  <span className="font-semibold mr-1">Roll:</span> {studentData.rollNumber}
                </span>
                <span className="flex items-center">
                  <span className="font-semibold mr-1">Branch:</span> {studentData.branch}
                </span>
                <span className="flex items-center">
                  <span className="font-semibold mr-1">Semester:</span> {studentData.semester}
                </span>
              </div>
            </div>
          </div>
          
          <button className="relative p-3 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition">
            <Bell className="w-6 h-6 text-white" />
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              {/* Glow Effect */}
              <div className={`absolute -top-10 -right-10 w-32 h-32 ${stat.bgColor} rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity`} />
              
              <div className="relative">
                <div className={`${stat.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${stat.iconColor}`} />
                </div>
                
                <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                
                {/* Animated Progress Bar */}
                <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${stat.color} rounded-full transition-all duration-1000`}
                    style={{ width: typeof stat.value === 'string' ? stat.value : '100%' }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Performance Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject-wise Marks Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <Award className="w-6 h-6 mr-2 text-purple-600" />
            Subject-wise Performance
          </h3>
          
          <div className="space-y-4">
            {subjectMarks.map((item, index) => (
              <div key={index} className="animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700 font-medium">{item.subject}</span>
                  <span className="text-gray-900 font-bold">{item.marks}%</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ 
                      width: `${item.marks}%`,
                      transitionDelay: `${index * 0.1}s`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance Trend */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-green-600" />
            Attendance Overview
          </h3>
          
          <div className="flex items-center justify-center h-48">
            <div className="relative w-48 h-48">
              {/* Circular Progress */}
              <svg className="transform -rotate-90 w-48 h-48">
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 80}`}
                  strokeDashoffset={`${2 * Math.PI * 80 * (1 - counters.attendance / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-gray-800">
                  {counters.attendance.toFixed(1)}%
                </span>
                <span className="text-gray-600 text-sm mt-1">Present</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">245</p>
              <p className="text-sm text-gray-600">Classes Attended</p>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <p className="text-2xl font-bold text-red-600">35</p>
              <p className="text-sm text-gray-600">Classes Missed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Updates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Announcements */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <Bell className="w-6 h-6 mr-2 text-orange-600" />
            Recent Announcements
          </h3>
          
          <div className="space-y-3">
            {recentAnnouncements.map((announcement, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl hover:shadow-md transition cursor-pointer border border-blue-100"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{announcement.title}</h4>
                    <p className="text-sm text-gray-600 mt-1 flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {announcement.date}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                    {announcement.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Materials */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <FileText className="w-6 h-6 mr-2 text-blue-600" />
            Recently Uploaded Materials
          </h3>
          
          <div className="space-y-3">
            {recentMaterials.map((material, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl hover:shadow-md transition cursor-pointer border border-purple-100"
              >
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-purple-600 font-semibold">{material.subject}</p>
                    <h4 className="font-semibold text-gray-800 text-sm">{material.title}</h4>
                    <p className="text-xs text-gray-600 mt-1">
                      By {material.uploadedBy} • {material.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Assignments Section */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <Clock className="w-6 h-6 mr-2 text-red-600" />
          Assignments & Tasks
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {assignments.map((assignment, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl border-2 hover:shadow-lg transition ${
                assignment.status === 'submitted'
                  ? 'bg-green-50 border-green-200'
                  : 'bg-orange-50 border-orange-200'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs font-semibold text-gray-600">{assignment.subject}</span>
                {assignment.status === 'submitted' ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                )}
              </div>
              
              <h4 className="font-semibold text-gray-800 mb-2">{assignment.title}</h4>
              
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="w-4 h-4 mr-1" />
                Due: {assignment.dueDate}
              </div>
              
              <div className="mt-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    assignment.status === 'submitted'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-orange-100 text-orange-700'
                  }`}
                >
                  {assignment.status === 'submitted' ? 'Submitted' : 'Pending'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-slide-in {
          animation: slide-in 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}

export default ModernDashboard;
