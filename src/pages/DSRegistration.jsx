import { useState } from 'react';
import Layout from '../components/Layout';
import { BookOpen, User, FileText, Send, Info, CheckCircle } from 'lucide-react';

const DSRegistration = () => {
  const [formData, setFormData] = useState({
    title: '',
    supervisor: '',
    type: 'Research',
    description: ''
  });

  const mockSupervisors = [
    { id: 1, name: 'Dr. Emily Carter', department: 'Computer Science', area: 'Machine Learning' },
    { id: 2, name: 'Prof. Michael Ross', department: 'Software Engineering', area: 'Distributed Systems' },
    { id: 3, name: 'Dr. Sarah Jenkins', department: 'Information Systems', area: 'Human-Computer Interaction' },
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Directed Study (DS) Registration</h1>
          <p className="text-sm text-gray-500">Apply for independent research or specialized study under faculty supervision.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Project Title</label>
                <div className="relative">
                  <BookOpen className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                  <input 
                    type="text"
                    placeholder="Enter your DS project title"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Supervisor</label>
                  <div className="relative">
                    <User className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                    <select 
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none"
                      value={formData.supervisor}
                      onChange={(e) => setFormData({...formData, supervisor: e.target.value})}
                    >
                      <option value="">Select a supervisor</option>
                      {mockSupervisors.map(s => (
                        <option key={s.id} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Study Type</label>
                  <select 
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  >
                    <option>Research</option>
                    <option>Development</option>
                    <option>Literature Review</option>
                    <option>Case Study</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Project Abstract</label>
                <div className="relative">
                  <FileText className="w-5 h-5 absolute left-4 top-4 text-gray-300" />
                  <textarea 
                    rows="5"
                    placeholder="Provide a brief overview of your proposed study..."
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
              </div>

              <button className="w-full py-4 bg-primary text-white rounded-2xl text-sm font-black hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 flex items-center justify-center">
                <Send className="w-4 h-4 mr-2" />
                Submit Registration
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-primary/5 p-6 rounded-[2rem] border border-primary/10">
              <h3 className="text-sm font-bold text-primary mb-4 flex items-center">
                <Info className="w-4 h-4 mr-2" />
                DS Guidelines
              </h3>
              <ul className="space-y-3">
                {[
                  'Minimum CGPA: 3.50',
                  'Max 4 credits per DS',
                  'Supervisor approval required',
                  'Final report due by week 15'
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-[11px] text-primary/70 font-medium">
                    <CheckCircle className="w-3 h-3 mr-2 mt-0.5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Past DS Projects</h3>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-xs font-bold text-gray-800 mb-1">Blockchain in Supply Chain</p>
                  <p className="text-[10px] text-gray-500">Supervisor: Dr. Ross • A+</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-xs font-bold text-gray-800 mb-1">NLP for Legal Documents</p>
                  <p className="text-[10px] text-gray-500">Supervisor: Dr. Carter • A</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DSRegistration;
