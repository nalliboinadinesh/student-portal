import { FileText } from 'lucide-react';

function QuestionPapers() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center mb-8">
        <FileText className="w-10 h-10 text-green-600 mr-3" />
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Question Papers</h2>
          <p className="text-gray-600">Download previous year question papers</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
        <FileText className="w-24 h-24 text-gray-300 mx-auto mb-6" />
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Coming Soon</h3>
        <p className="text-gray-600 mb-6">
          Question papers will be available soon. Check back later for previous year question papers.
        </p>
        <div className="inline-block bg-green-100 text-green-800 px-6 py-3 rounded-lg">
          <p className="font-semibold">Feature Under Development</p>
        </div>
      </div>
    </div>
  );
}

export default QuestionPapers;
