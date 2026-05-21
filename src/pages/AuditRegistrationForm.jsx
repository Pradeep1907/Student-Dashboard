import { useState } from 'react';
import Layout from '../components/Layout';
import { Search, Eye, FileText, CheckCircle, Info, ShieldCheck } from 'lucide-react';

const AuditRegistrationForm = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [agreed, setAgreed] = useState(false);

  const mockCourses = [
    { id: 1, code: 'HUM101', name: 'Art History', instructor: 'Dr. Jane Smith', slots: 5 },
    { id: 2, code: 'MUS205', name: 'Music Theory', instructor: 'Prof. Alan Wright', slots: 3 },
    { id: 3, code: 'PHI302', name: 'Modern Philosophy', instructor: 'Dr. Leo Brown', slots: 8 },
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <Eye className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-black text-gray-800 tracking-tight">Audit Course Registration</h1>
          <p className="text-sm text-gray-500 max-w-md mx-auto">Attend lectures without earning credits. Perfect for exploring new subjects without the pressure of grades.</p>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-8">
          <section className="space-y-4">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] flex items-center">
              Find a Course to Audit
            </h3>
            <div className="relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text"
                placeholder="Search by course name or code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-primary/20 outline-none transition-all shadow-inner"
              />
            </div>

            <div className="space-y-3">
              {mockCourses.map((course) => (
                <div 
                  key={course.id}
                  onClick={() => setSelectedCourse(course)}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                    selectedCourse?.id === course.id 
                    ? 'border-primary bg-primary/5' 
                    : 'border-gray-100 hover:border-gray-200 bg-gray-50/50'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                      selectedCourse?.id === course.id ? 'bg-primary text-white' : 'bg-white text-gray-400 group-hover:bg-gray-100'
                    }`}>
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">{course.name}</p>
                      <p className="text-[11px] text-gray-500 font-medium">{course.code} • {course.instructor}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{course.slots} audit slots</span>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedCourse?.id === course.id ? 'bg-primary border-primary' : 'border-gray-200'
                    }`}>
                      {selectedCourse?.id === course.id && <CheckCircle className="w-4 h-4 text-white" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4 pt-4 border-t border-gray-50">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] flex items-center">
              Audit Declaration
            </h3>
            <div className="p-6 bg-gray-900 rounded-[2rem] text-white">
              <div className="flex items-start space-x-4">
                <ShieldCheck className="w-6 h-6 text-primary-light flex-shrink-0 mt-1" />
                <div className="space-y-4">
                  <p className="text-xs text-gray-300 leading-relaxed font-medium">
                    By auditing this course, I understand that I will not receive academic credits, nor will the course count towards my degree requirements. I will not be required to take exams or submit assignments unless permitted by the instructor.
                  </p>
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <div 
                      onClick={() => setAgreed(!agreed)}
                      className={`w-5 h-5 rounded-md border-2 transition-all flex items-center justify-center ${
                        agreed ? 'bg-primary border-primary' : 'border-white/20'
                      }`}
                    >
                      {agreed && <CheckCircle className="w-4 h-4" />}
                    </div>
                    <span className="text-xs font-bold">I acknowledge and accept the audit terms.</span>
                  </label>
                </div>
              </div>
            </div>
          </section>

          <button 
            disabled={!selectedCourse || !agreed}
            className="w-full py-5 bg-primary text-white rounded-[1.5rem] text-sm font-black hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest"
          >
            Submit Audit Request
          </button>
        </div>

        <div className="flex items-center justify-center space-x-8 text-gray-400">
          <div className="flex items-center space-x-2">
            <Info className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider">Audit Fee: $100</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 text-success" />
            <span className="text-[11px] font-bold uppercase tracking-wider">Instructor Approval Required</span>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AuditRegistrationForm;
