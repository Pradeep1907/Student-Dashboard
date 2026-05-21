import Layout from '../components/Layout';
import { ShieldCheck, Info, CheckCircle, AlertTriangle, FileText, Send } from 'lucide-react';
import { useState } from 'react';

const PassFailPolicy = () => {
  const [agreed, setAgreed] = useState(false);

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight flex items-center">
            <ShieldCheck className="w-8 h-8 mr-3 text-success" />
            Pass / Fail Policy Application
          </h1>
          <p className="text-sm text-gray-500">Apply for the S/U (Satisfactory/Unsatisfactory) grading option for eligible courses.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-primary" /> Eligible Courses for Fall 2025
              </h3>
              <div className="space-y-4">
                {[
                  { name: 'Indian Civilisations', code: 'HIS101', credits: 4, type: 'Elective' },
                  { name: 'Art History', code: 'FA102', credits: 3, type: 'Humanities' },
                ].map((course, i) => (
                  <div key={i} className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-100 group">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary font-black text-xs">
                        {course.code}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{course.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{course.type} • {course.credits} Credits</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-gray-800">Terms & Conditions</h3>
              <div className="space-y-4 max-h-48 overflow-y-auto p-4 bg-gray-50 rounded-2xl text-xs text-gray-600 leading-relaxed scrollbar-thin scrollbar-thumb-gray-200">
                <p>1. Once a course is converted to Pass/Fail, it cannot be reverted back to letter grading under any circumstances.</p>
                <p>2. "Pass" (S) grade will be awarded for marks above 40%, and "Fail" (U) for marks below 40%.</p>
                <p>3. Pass/Fail courses do not contribute to the CGPA calculation but do contribute towards the total credit requirement for graduation.</p>
                <p>4. This option is not available for Core Departmental courses or Mandatory Foundation courses.</p>
                <p>5. Students must maintain a minimum CGPA of 2.0 to be eligible for this policy.</p>
              </div>
              <label className="flex items-center space-x-3 cursor-pointer group">
                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${agreed ? 'bg-primary border-primary' : 'border-gray-200 group-hover:border-primary'}`}>
                  {agreed && <CheckCircle className="w-4 h-4 text-white" />}
                  <input type="checkbox" className="hidden" onChange={() => setAgreed(!agreed)} />
                </div>
                <span className="text-sm font-medium text-gray-700">I have read and agree to the Pass/Fail policy terms.</span>
              </label>
              <button 
                disabled={!agreed}
                className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center ${
                  agreed ? 'bg-primary text-white shadow-lg shadow-primary/20 hover:scale-[1.02]' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4 mr-2" /> Submit Application
              </button>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-100 space-y-6">
              <div className="flex items-center space-x-3 text-amber-600">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="font-black uppercase text-[10px] tracking-widest">Warning</h3>
              </div>
              <p className="text-sm text-amber-800 leading-relaxed">
                Choosing Pass/Fail might impact your eligibility for certain <strong>post-graduate programs</strong> or <strong>international scholarships</strong> that require explicit letter grades.
              </p>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
              <h3 className="font-bold text-gray-800 flex items-center">
                <Info className="w-5 h-5 mr-2 text-primary" /> Policy FAQ
              </h3>
              <div className="space-y-4">
                {[
                  { q: 'Will it show on my transcript?', a: 'Yes, it will appear as "S" or "U".' },
                  { q: 'What is the deadline?', a: 'May 30, 2026 for this semester.' },
                ].map((faq, i) => (
                  <div key={i} className="space-y-1">
                    <p className="text-xs font-bold text-gray-800">{faq.q}</p>
                    <p className="text-xs text-gray-500">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PassFailPolicy;
