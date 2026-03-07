import { Award, Users, BookOpen, Building, Calendar, Trophy, Eye, Target } from 'lucide-react';

function AboutCollege() {
  const visionPoints = [
    'Sir Cr Reddy Polytechnic Shall Be The Leading Institution Of Higher Professionals, Lecturer\'s And Technical Education.',
    'To Achieve And Maintain The Status Of Internationally Reputed Institue Of Excellence In Technical Education.',
    'A Common Thread In Our Vision Is Desired To Produce Graduates Who Can Contribute To The Betterment Of Society, Industry And Nation.'
  ];

  const missionPoints = [
    'To Inculcate Entrepreneurship Skills & Leadership Qualities In The Learners Through A Culture Of Innovation And Excellence.',
    'To Ensure A Viable Acadamic Ambience Conductive Intellectual Growth And Skill Acquisition',
    'To Develop Competent Engineering Professionals Through High Quality Acadamic Instructions And Industry Collaborations ,with A Focus On Sustainable And Inclusive Technology.',
    'To Provide The Students With Knowledge, skills, values And Sensitivity To Face The Challenges In Both Acadamic And Personal Life.'
  ];

  const legacyPoints = [
    { label: 'Established in 1999', value: '1999' },
    { label: 'AICTE Approved Institution', value: 'AICTE' },
    { label: 'Affiliated to SBTET, Andhra Pradesh', value: 'SBTET' },
    { label: 'Counselling Code: CRRE', value: 'CRRE' },
    { label: '40+ Years of Excellence', value: '40+' }
  ];

  const achievements = [
    { label: '2000+ Successful Alumni', value: '2000+' },
    { label: '95% Placement Record', value: '95%' },
    { label: 'State-of-the-art Infrastructure', icon: '🏛️' },
    { label: 'Industry Partnerships', icon: '🤝' },
    { label: 'Research & Innovation Hub', icon: '🔬' }
  ];

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-8 md:p-12 shadow-2xl">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>

        <div className="relative z-10 text-center">
          <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <span className="text-blue-900 font-bold text-3xl md:text-4xl">CR</span>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Sir C Ramalinga Reddy Polytechnic
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            A premier institution committed to providing quality technical education and shaping future engineers
          </p>
        </div>
      </div>

      {/* Vision & Mission Section */}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center">Vision & Mission</h2>
        <p className="text-center text-blue-200 mb-8">Guiding principles that drive our educational excellence</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Our Vision */}
          <div className="bg-blue-50 bg-opacity-95 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mr-4">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900">Our Vision</h3>
            </div>
            <ul className="space-y-4">
              {visionPoints.map((point, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">•</span>
                  <span className="text-gray-700 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Mission */}
          <div className="bg-green-50 bg-opacity-95 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mr-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-green-900">Our Mission</h3>
            </div>
            <ul className="space-y-4">
              {missionPoints.map((point, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-600 mr-3 mt-1">•</span>
                  <span className="text-gray-700 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Courses Offered & Admissions */}
      <div className="bg-white bg-opacity-95 rounded-2xl p-6 md:p-8 shadow-xl">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">Courses Offered & Admissions</h2>
        <p className="text-center text-gray-600 mb-8">AICTE Approved Programs with Industry-Relevant Curriculum</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <span className="text-white font-bold">1</span>
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold">Diploma in Civil Engineering</h3>
              <p className="text-gray-600 text-sm">Duration: 3 Years | Intake: 60 seats</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <span className="text-white font-bold">2</span>
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold">Diploma in Computer Engineering</h3>
              <p className="text-gray-600 text-sm">Duration: 3 Years | Intake: 132 seats</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <span className="text-white font-bold">3</span>
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold">Diploma in Electronics and Communication Engineering</h3>
              <p className="text-gray-600 text-sm">Duration: 3 Years | Intake: 264 seats</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <span className="text-white font-bold">4</span>
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold">Diploma in Electrical and Electronics Engineering</h3>
              <p className="text-gray-600 text-sm">Duration: 3 Years | Intake: 66 seats</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <span className="text-white font-bold">5</span>
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold">Diploma in Mechanical Engineering</h3>
              <p className="text-gray-600 text-sm">Duration: 3 Years | Intake: 132 seats</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <span className="text-white font-bold">6</span>
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold">Diploma in Artificial Intelligence and Machine Learning</h3>
              <p className="text-gray-600 text-sm">Duration: 3 Years | Intake: 66 seats</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <span className="text-white font-bold">7</span>
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold">Diploma in Communication and Computer Networking</h3>
              <p className="text-gray-600 text-sm">Duration: 3 Years | Intake: 66 seats</p>
            </div>
          </div>
        </div>
      </div>
      {/* About Our College */}
      <div className="bg-white bg-opacity-95 rounded-2xl p-6 md:p-8 shadow-xl">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About Our College</h2>
        
        <div className="space-y-4 text-gray-700 leading-relaxed mb-8">
          <p>
            Sir C Ramalinga Reddy Polytechnic is the first Polytechnic College in private sector in Andhra Pradesh sanctioned and recognized by All India Council for Technical Education (AICTE). This College is permanently affiliated to SBTET Since inception. Since its inception in 1980, Sir C Ramalinga Reddy Polytechnic has been a premier institute for quality Polytechnic education in Andhra Pradesh. The Stewardship of the institute has been managed by the last four decades as seen the institute fulfilling its motto of QUALITY SERVICE & VALUE BASED EDUCATION to the student community. Adhering to its core values, the institute gives top priority to ethical values and high standards and a commitment to value based education. We believe in working honestly and sincerely, in building trust and in maintaining a long lasting relationship with the Society. Our team comprises of highly qualified and motivated faculty, who competence and a high degree of efficiency and culture are an important asset for the Overall achievement. The College is situated in Eluru, the Head Quarters of West Godavari district. It is surrounded by beautiful paddy fields and is on Chennai-Howrah highway and train route. A large number of buses and trains run via this town. It is easily accessible from any part of the country by rail as well as road. The College is located in its own sprawling campus with an area of 11.19 acres. Its magnanimous infrastructure and greenery attracts the attention of every visitor who pass by. The vast green campus housing several Departments provides a stimulating environment to the high caliber staff and students of the institution. The Campus at Vatluru is a place where students from all walks of life are under a single umbrella pursuing their Diploma course.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Our Legacy */}
          <div className="bg-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-900 mb-4">Our Legacy</h3>
            <ul className="space-y-3">
              {legacyPoints.map((item, index) => (
                <li key={index} className="flex items-center">
                  <span className="text-blue-600 mr-3">•</span>
                  <span className="text-gray-700">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Achievements */}
          <div className="bg-green-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-900 mb-4">Our Achievements</h3>
            <ul className="space-y-3">
              {achievements.map((item, index) => (
                <li key={index} className="flex items-center">
                  <span className="text-green-600 mr-3">{item.icon || '•'}</span>
                  <span className="text-gray-700">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-l-4 border-blue-600">
          <p className="text-gray-700 leading-relaxed">
            Our commitment to quality education, combined with modern infrastructure and experienced faculty, ensures that our students receive the best possible technical education. We focus on holistic development, preparing our students not just academically but also professionally and personally for the challenges of the modern world.
          </p>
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

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}

export default AboutCollege;
