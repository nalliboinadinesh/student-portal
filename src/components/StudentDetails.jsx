import { User, Mail, Phone, BookOpen, ClipboardCheck, FileText, Download, ArrowLeft } from 'lucide-react';

function StudentDetails({ studentData, setStudentData }) {
  const { student, attendance, overallAttendance, marks, materials } = studentData;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => setStudentData(null)}
          className="mb-6 flex items-center text-blue-600 hover:text-blue-800 font-semibold"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Search
        </button>

        {/* Personal Information */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <User className="w-6 h-6 mr-2 text-blue-600" />
            Personal Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600">Name</p>
              <p className="text-lg font-semibold">{student.name}</p>
            </div>
            <div>
              <p className="text-gray-600">PIN Number</p>
              <p className="text-lg font-semibold">{student.pin}</p>
            </div>
            <div>
              <p className="text-gray-600">Branch</p>
              <p className="text-lg font-semibold">{student.branch}</p>
            </div>
            <div>
              <p className="text-gray-600">Regulation</p>
              <p className="text-lg font-semibold">{student.regulation}</p>
            </div>
            <div>
              <p className="text-gray-600">Semester</p>
              <p className="text-lg font-semibold">Semester {student.semester}</p>
            </div>
            <div>
              <p className="text-gray-600 flex items-center">
                <Phone className="w-4 h-4 mr-1" />
                Phone
              </p>
              <p className="text-lg font-semibold">{student.phone}</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-gray-600 flex items-center">
                <Mail className="w-4 h-4 mr-1" />
                Email
              </p>
              <p className="text-lg font-semibold">{student.email}</p>
            </div>
          </div>
        </div>

        {/* Attendance Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <ClipboardCheck className="w-6 h-6 mr-2 text-green-600" />
            Attendance
          </h2>
          <div className="mb-4">
            <p className="text-gray-600">Overall Attendance</p>
            <p className="text-3xl font-bold text-blue-600">{overallAttendance}%</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Subject</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Attendance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {attendance.map((record, index) => (
                  <tr key={index}>
                    <td className="px-4 py-3">{record.subject}</td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        record.percentage >= 75 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {record.percentage}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Marks Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <FileText className="w-6 h-6 mr-2 text-purple-600" />
            Marks
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Subject</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Internal Marks</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Semester Marks</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {marks.map((mark, index) => (
                  <tr key={index}>
                    <td className="px-4 py-3">{mark.subject}</td>
                    <td className="px-4 py-3">{mark.internalMarks}/30</td>
                    <td className="px-4 py-3">{mark.semesterMarks}/100</td>
                    <td className="px-4 py-3 font-semibold">
                      {mark.internalMarks + mark.semesterMarks}/130
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Materials Section */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <BookOpen className="w-6 h-6 mr-2 text-orange-600" />
            Study Materials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {materials.map((material, index) => (
              <div key={index} className="border rounded-lg p-4 hover:shadow-md transition">
                <h3 className="font-semibold text-lg mb-2">{material.title}</h3>
                <p className="text-sm text-gray-600 mb-1">Subject: {material.subject}</p>
                <p className="text-sm text-gray-600 mb-3">Type: {material.fileType}</p>
                <a
                  href={`https://backend-f3vo.onrender.com/${material.filePath}`}
                  download
                  className="flex items-center text-blue-600 hover:text-blue-800 font-semibold"
                >
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDetails;
