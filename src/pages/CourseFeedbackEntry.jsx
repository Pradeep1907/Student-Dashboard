import Layout from '../components/Layout';
import { MessageSquare, Star, Send, AlertCircle, Info } from 'lucide-react';
import { useState } from 'react';

const CourseFeedbackEntry = () => {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [ratings, setRatings] = useState({ content: 0, teaching: 0, resources: 0 });

  const courses = [
    { id: 1, name: 'Indian Civilisations', code: 'HIS101', faculty: 'Dr. Arnab Kumar' },
    { id: 2, name: 'Advanced Mathematics', code: 'MAT202', faculty: 'Prof. Sarah Miller' },
    { id: 3, name: 'Computer Networks', code: 'CS301', faculty: 'Dr. James Wilson' },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight flex items-center">
            <MessageSquare className="w-8 h-8 mr-3 text-primary" />
            Course Feedback Entry
          </h1>
          <p className="text-sm text-gray-500">Your feedback helps us improve the quality of education.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Select Course</label>
                <select 
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full p-4 bg-gray-50 border-0 rounded-2xl text-sm font-bold text-gray-700 focus:ring-2 focus:ring-primary/10 appearance-none cursor-pointer"
                >
                  <option value="">Choose a course to provide feedback</option>
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.code}) - {c.faculty}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                {['Course Content', 'Teaching Quality', 'Resources'].map((label, i) => (
                  <div key={i} className="space-y-3">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">{label}</p>
                    <div className="flex justify-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button 
                          key={star}
                          onClick={() => setRatings({...ratings, [label.toLowerCase().split(' ')[0]]: star})}
                          className={`p-1 transition-all transform hover:scale-110 ${
                            ratings[label.toLowerCase().split(' ')[0]] >= star ? 'text-amber-400' : 'text-gray-200'
                          }`}
                        >
                          <Star className={`w-6 h-6 ${ratings[label.toLowerCase().split(' ')[0]] >= star ? 'fill-current' : ''}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-4">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Detailed Comments</label>
                <textarea 
                  rows="5"
                  placeholder="Share your experience with this course..."
                  className="w-full p-6 bg-gray-50 border-0 rounded-[2rem] text-sm text-gray-700 focus:ring-2 focus:ring-primary/10 outline-none resize-none"
                ></textarea>
              </div>

              <button className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transform hover:-translate-y-0.5 transition-all flex items-center justify-center">
                <Send className="w-4 h-4 mr-2" /> Submit Feedback
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 space-y-4">
              <div className="flex items-center space-x-3 text-amber-600">
                <AlertCircle className="w-6 h-6" />
                <h3 className="font-black uppercase text-[10px] tracking-widest">Confidentiality</h3>
              </div>
              <p className="text-xs text-amber-800 leading-relaxed">
                All feedback is <strong>anonymous</strong>. Your responses are aggregated and shared with the department only after grades are finalised to ensure unbiased reporting.
              </p>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm space-y-6">
              <h3 className="font-bold text-gray-800">Pending Feedbacks</h3>
              <div className="space-y-4">
                {courses.slice(1).map((c, i) => (
                  <div key={i} className="flex items-center p-4 bg-gray-50 rounded-2xl group cursor-pointer hover:bg-primary/5 transition-all">
                    <div className="p-3 bg-white text-primary rounded-xl mr-4 shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                      <Star className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-800">{c.name}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">{c.code}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary/5 p-6 rounded-[2rem] border border-primary/10 flex items-start space-x-4">
              <Info className="w-5 h-5 text-primary mt-0.5" />
              <p className="text-[10px] font-bold text-primary/70 leading-relaxed uppercase">
                Completing course feedback is mandatory for viewing semester results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CourseFeedbackEntry;
