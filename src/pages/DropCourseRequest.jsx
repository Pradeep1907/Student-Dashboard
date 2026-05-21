import { useState } from 'react';
import Layout from '../components/Layout';
import { Trash2, AlertCircle, FileWarning, CheckCircle, Info, ChevronRight } from 'lucide-react';

const DropCourseRequest = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [reason, setReason] = useState('');

  const registeredCourses = [
    { id: 1, code: 'CS401', name: 'Machine Learning', instructor: 'Dr. Sarah Smith', credits: 4 },
    { id: 2, code: 'CS402', name: 'Cloud Computing', instructor: 'Prof. James Wilson', credits: 4 },
    { id: 3, code: 'ENG202', name: 'Technical Writing', instructor: 'Ms. Emily Brown', credits: 2 },
  ];

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Drop Course Request</h1>
            <p className="text-sm text-gray-500">Formally request to withdraw from a registered course.</p>
          </div>
          <div className="flex items-center space-x-2 text-xs font-bold text-red-600 bg-red-50 px-4 py-2 rounded-full border border-red-100">
            <AlertCircle className="w-4 h-4" />
            <span>Drop Period Ends: Oct 30, 2023</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-8">
              <section className="space-y-4">
                <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest flex items-center">
                  1. Select Course to Drop
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {registeredCourses.map((course) => (
                    <div 
                      key={course.id}
                      onClick={() => setSelectedCourse(course)}
                      className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                        selectedCourse?.id === course.id 
                        ? 'border-red-200 bg-red-50/30' 
                        : 'border-gray-100 hover:border-gray-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-xl transition-colors ${
                          selectedCourse?.id === course.id ? 'bg-red-500 text-white' : 'bg-gray-50 text-gray-400 group-hover:bg-gray-100'
                        }`}>
                          <Trash2 className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-800">{course.name}</p>
                          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{course.code} • {course.credits} Credits</p>
                        </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        selectedCourse?.id === course.id ? 'bg-red-500 border-red-500' : 'border-gray-200'
                      }`}>
                        {selectedCourse?.id === course.id && <CheckCircle className="w-4 h-4 text-white" />}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4 pt-4 border-t border-gray-50">
                <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest flex items-center">
                  2. Reason for Dropping
                </h3>
                <textarea 
                  rows="4"
                  placeholder="Please provide a brief justification for this request..."
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-red-500/10 outline-none transition-all resize-none"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </section>

              <div className="pt-4">
                <button 
                  disabled={!selectedCourse}
                  className="w-full py-4 bg-red-500 text-white rounded-2xl text-sm font-black hover:bg-red-600 transition-all shadow-lg shadow-red-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  Submit Drop Request
                  <ChevronRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-amber-900 rounded-[2rem] p-8 text-white shadow-xl shadow-amber-900/10">
              <h3 className="text-lg font-black mb-6 flex items-center">
                <FileWarning className="w-5 h-5 mr-2 text-amber-400" />
                Academic Impact
              </h3>
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] font-black text-amber-400 uppercase tracking-widest mb-1">Total Credits Change</p>
                  <p className="text-2xl font-black">18 → {18 - (selectedCourse?.credits || 0)}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-amber-400 uppercase tracking-widest mb-1">Minimum Requirement</p>
                  <p className="text-sm font-bold">12 Credits Required</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-[11px] text-amber-100/80 leading-relaxed font-medium">
                    Dropping a course may affect your scholarship eligibility and expected graduation date.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center">
                <Info className="w-4 h-4 mr-2 text-primary" />
                Drop Policy
              </h3>
              <ul className="space-y-3">
                {[
                  'No refund after week 4',
                  'Instructor approval required',
                  'Advisor consultation recommended',
                  'Will appear as "W" on transcript'
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-[11px] text-gray-500 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mr-2 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DropCourseRequest;
