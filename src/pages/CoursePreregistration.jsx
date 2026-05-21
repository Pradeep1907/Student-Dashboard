import { useState } from 'react';
import Layout from '../components/Layout';
import { ClipboardList, CheckCircle2, ChevronRight, AlertCircle, BookOpen } from 'lucide-react';

const CoursePreregistration = () => {
  const [step, setStep] = useState(1);
  const [selectedCourses, setSelectedCourses] = useState([]);

  const mockAvailableCourses = [
    { id: 1, code: 'CS301', name: 'Software Engineering', credits: 4, type: 'Core' },
    { id: 2, code: 'CS302', name: 'Database Management Systems', credits: 4, type: 'Core' },
    { id: 3, code: 'CS303', name: 'Artificial Intelligence', credits: 3, type: 'Elective' },
    { id: 4, code: 'CS304', name: 'Computer Networks', credits: 4, type: 'Core' },
    { id: 5, code: 'CS305', name: 'Human Computer Interaction', credits: 3, type: 'Elective' },
  ];

  const toggleCourse = (course) => {
    if (selectedCourses.find(c => c.id === course.id)) {
      setSelectedCourses(selectedCourses.filter(c => c.id !== course.id));
    } else {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Course Preregistration</h1>
            <p className="text-sm text-gray-500">Express your interest in upcoming courses for the next semester.</p>
          </div>
          <div className="flex items-center space-x-2 text-sm font-medium text-amber-600 bg-amber-50 px-4 py-2 rounded-full border border-amber-100">
            <AlertCircle className="w-4 h-4" />
            <span>Deadline: 15th Oct, 2023</span>
          </div>
        </div>

        {/* Steps */}
        <div className="flex items-center space-x-4 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step === s ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/20' : 
                step > s ? 'bg-success text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
              </div>
              {s < 3 && <div className={`w-12 h-0.5 mx-2 ${step > s ? 'bg-success' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {step === 1 && (
              <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8">
                <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-primary" />
                  Select Courses of Interest
                </h2>
                <div className="space-y-3">
                  {mockAvailableCourses.map((course) => (
                    <div 
                      key={course.id}
                      onClick={() => toggleCourse(course)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                        selectedCourses.find(c => c.id === course.id) 
                        ? 'border-primary bg-primary/5 shadow-sm' 
                        : 'border-gray-100 hover:border-gray-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-xl transition-colors ${
                          selectedCourses.find(c => c.id === course.id) ? 'bg-primary text-white' : 'bg-gray-50 text-gray-400 group-hover:bg-gray-100'
                        }`}>
                          <ClipboardList className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-800">{course.name}</p>
                          <p className="text-xs text-gray-500">{course.code} • {course.credits} Credits • {course.type}</p>
                        </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        selectedCourses.find(c => c.id === course.id) ? 'bg-primary border-primary' : 'border-gray-200'
                      }`}>
                        {selectedCourses.find(c => c.id === course.id) && <CheckCircle2 className="w-4 h-4 text-white" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8">
                <h2 className="text-lg font-bold text-gray-800 mb-6">Course Preferences</h2>
                <div className="space-y-6">
                  {selectedCourses.map((course) => (
                    <div key={course.id} className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Priority for {course.name}</label>
                      <select className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20">
                        <option>High Priority</option>
                        <option>Medium Priority</option>
                        <option>Low Priority</option>
                      </select>
                    </div>
                  ))}
                  {selectedCourses.length === 0 && <p className="text-gray-500 italic">No courses selected in previous step.</p>}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8 text-center py-12">
                <div className="w-20 h-20 bg-green-50 text-success rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-black text-gray-800 mb-2">Ready to Submit!</h2>
                <p className="text-gray-500 mb-8 max-w-sm mx-auto">Please review your selections before final submission. This cannot be changed later.</p>
                <div className="bg-gray-50 rounded-2xl p-6 text-left max-w-md mx-auto mb-8">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Summary</p>
                  <div className="space-y-2">
                    {selectedCourses.map(c => (
                      <div key={c.id} className="flex justify-between items-center text-sm">
                        <span className="font-medium text-gray-700">{c.name}</span>
                        <span className="text-gray-400 font-mono">{c.code}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between items-center">
              <button 
                onClick={() => setStep(s => Math.max(1, s - 1))}
                disabled={step === 1}
                className="px-6 py-2.5 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-100 disabled:opacity-0 transition-all"
              >
                Back
              </button>
              <button 
                onClick={() => step < 3 ? setStep(s => s + 1) : alert('Submitted!')}
                className="flex items-center px-8 py-2.5 bg-primary text-white rounded-xl text-sm font-bold hover:shadow-lg hover:shadow-primary/25 transition-all"
              >
                {step === 3 ? 'Confirm Submission' : 'Next Step'}
                {step < 3 && <ChevronRight className="w-4 h-4 ml-2" />}
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <h3 className="text-sm font-bold text-gray-800 mb-4">Registration Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Credits Selected</p>
                    <p className="text-2xl font-black text-gray-800">{selectedCourses.reduce((a, b) => a + b.credits, 0)}</p>
                  </div>
                  <p className="text-xs font-bold text-gray-400">Limit: 24</p>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${(selectedCourses.reduce((a, b) => a + b.credits, 0) / 24) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="bg-primary/5 rounded-3xl p-6 border border-primary/10">
              <h3 className="text-sm font-bold text-primary mb-2">Need Help?</h3>
              <p className="text-xs text-primary/70 leading-relaxed">If you're having trouble selecting courses, please contact your academic advisor or refer to the course catalog.</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CoursePreregistration;
