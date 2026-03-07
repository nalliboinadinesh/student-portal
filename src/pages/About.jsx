import { Info, MapPin, Phone, Mail, Globe } from 'lucide-react';

function About() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center mb-8">
        <Info className="w-10 h-10 text-blue-600 mr-3" />
        <div>
          <h2 className="text-3xl font-bold text-gray-800">About Us</h2>
          <p className="text-gray-600">Sir C.R. Reddy Polytechnic College</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">About the College</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Sir C.R. Reddy Polytechnic College is a premier technical education institution committed to providing quality education in various engineering disciplines. Established with the vision of creating skilled professionals, the college has been at the forefront of technical education.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Our college offers diploma programs in Computer Science & Engineering, Electronics & Communication Engineering, Electrical & Electronics Engineering, Mechanical Engineering, and Civil Engineering. We focus on practical learning and industry-oriented training to prepare students for successful careers.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Departments</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Computer Science & Engineering',
            'Electronics & Communication Engineering',
            'Electrical & Electronics Engineering',
            'Mechanical Engineering',
            'Civil Engineering'
          ].map((dept, index) => (
            <div key={index} className="flex items-center p-4 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
              <span className="text-gray-800 font-medium">{dept}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>
        <div className="space-y-4">
          <div className="flex items-start">
            <MapPin className="w-6 h-6 text-blue-600 mr-3 mt-1" />
            <div>
              <p className="font-semibold text-gray-800">Address</p>
              <p className="text-gray-600">Sir C.R. Reddy Polytechnic College<br />Eluru, Andhra Pradesh, India</p>
            </div>
          </div>
          <div className="flex items-center">
            <Phone className="w-6 h-6 text-blue-600 mr-3" />
            <div>
              <p className="font-semibold text-gray-800">Phone</p>
              <p className="text-gray-600">+91-XXXXXXXXXX</p>
            </div>
          </div>
          <div className="flex items-center">
            <Mail className="w-6 h-6 text-blue-600 mr-3" />
            <div>
              <p className="font-semibold text-gray-800">Email</p>
              <p className="text-gray-600">info@crreddypolytechnic.edu</p>
            </div>
          </div>
          <div className="flex items-center">
            <Globe className="w-6 h-6 text-blue-600 mr-3" />
            <div>
              <p className="font-semibold text-gray-800">Website</p>
              <p className="text-gray-600">www.crreddypolytechnic.edu</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
