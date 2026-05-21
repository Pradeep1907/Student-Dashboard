import { useState } from 'react';
import Layout from '../components/Layout';
import { Users, Target, Building2, Calendar, FileCheck, Info } from 'lucide-react';

const TPRegistration = () => {
  const [registrationType, setRegistrationType] = useState('Individual');

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Term Project (TP) Registration</h1>
            <p className="text-sm text-gray-500">Register your final year project or specialized term assignment.</p>
          </div>
          <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
            <button 
              onClick={() => setRegistrationType('Individual')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${registrationType === 'Individual' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Individual
            </button>
            <button 
              onClick={() => setRegistrationType('Group')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${registrationType === 'Group' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Group
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-black text-gray-800 flex items-center">
                  <Target className="w-5 h-5 mr-2 text-primary" />
                  Project Definition
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Project Theme</label>
                    <select className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all">
                      <option>Web Development</option>
                      <option>Mobile Applications</option>
                      <option>AI / Machine Learning</option>
                      <option>Hardware / IoT</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Proposed Title</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Smart Campus Navigation"
                      className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {registrationType === 'Group' && (
                <div className="space-y-4 pt-4 border-t border-gray-50">
                  <h3 className="text-lg font-black text-gray-800 flex items-center">
                    <Users className="w-5 h-5 mr-2 text-primary" />
                    Team Members
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Member 1 ID (Leader)" className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm" disabled value="STU2023001" />
                    <input type="text" placeholder="Member 2 ID" className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm" />
                    <input type="text" placeholder="Member 3 ID" className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm" />
                  </div>
                </div>
              )}

              <div className="space-y-4 pt-4 border-t border-gray-50">
                <h3 className="text-lg font-black text-gray-800 flex items-center">
                  <Building2 className="w-5 h-5 mr-2 text-primary" />
                  Industry Collaboration (Optional)
                </h3>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Partner Organization</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Google, Microsoft, Local Startup"
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="pt-6">
                <button className="w-full py-4 bg-primary text-white rounded-2xl text-sm font-black hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
                  Submit TP Registration
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-900 rounded-[2rem] p-8 text-white">
              <h3 className="text-lg font-black mb-6 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-primary-light" />
                Key Milestones
              </h3>
              <div className="space-y-6">
                {[
                  { title: 'Proposal Submission', date: 'Oct 20, 2023', status: 'Upcoming' },
                  { title: 'Mid-term Review', date: 'Nov 15, 2023', status: 'Pending' },
                  { title: 'Final Presentation', date: 'Dec 10, 2023', status: 'Pending' },
                ].map((m, i) => (
                  <div key={i} className="flex justify-between items-start border-l-2 border-primary-light/20 pl-4 py-1">
                    <div>
                      <p className="text-sm font-bold">{m.title}</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">{m.date}</p>
                    </div>
                    <span className="text-[10px] font-black text-primary-light">{m.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center">
                <FileCheck className="w-4 h-4 mr-2 text-success" />
                Required Documents
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-gray-50 rounded-xl flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-600">Project Proposal</span>
                  <button className="text-[10px] font-black text-primary">UPLOAD</button>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-600">Supervisor Consent</span>
                  <button className="text-[10px] font-black text-primary">UPLOAD</button>
                </div>
              </div>
              <div className="mt-4 flex items-start p-3 bg-amber-50 rounded-xl">
                <Info className="w-3 h-3 text-amber-500 mr-2 mt-0.5" />
                <p className="text-[10px] text-amber-600 leading-relaxed font-medium">Documents must be in PDF format and under 5MB.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TPRegistration;
