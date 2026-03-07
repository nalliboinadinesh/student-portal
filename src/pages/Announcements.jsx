import { Bell } from 'lucide-react';

function Announcements() {
  const announcements = [
    {
      id: 1,
      title: 'Semester Examinations Schedule',
      date: '2024-03-01',
      priority: 'high',
      content: 'The semester examinations will commence from March 15, 2024. Students are advised to check the detailed timetable on the notice board.'
    },
    {
      id: 2,
      title: 'Library Timings Extended',
      date: '2024-02-28',
      priority: 'normal',
      content: 'Library timings have been extended till 8:00 PM on weekdays to facilitate students during examination preparation.'
    },
    {
      id: 3,
      title: 'Workshop on AI and Machine Learning',
      date: '2024-02-25',
      priority: 'normal',
      content: 'A two-day workshop on AI and Machine Learning will be conducted on March 10-11, 2024. Interested students can register at the department office.'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center mb-8">
        <Bell className="w-10 h-10 text-orange-600 mr-3" />
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Announcements</h2>
          <p className="text-gray-600">Stay updated with latest announcements</p>
        </div>
      </div>

      <div className="space-y-6">
        {announcements.map((announcement) => (
          <div key={announcement.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-3 ${
                  announcement.priority === 'high' ? 'bg-red-500' : 'bg-blue-500'
                }`}></div>
                <h3 className="text-xl font-bold text-gray-800">{announcement.title}</h3>
              </div>
              <span className="text-sm text-gray-500">{announcement.date}</span>
            </div>
            <p className="text-gray-700 leading-relaxed">{announcement.content}</p>
            {announcement.priority === 'high' && (
              <div className="mt-4 inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                Important
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Announcements;
