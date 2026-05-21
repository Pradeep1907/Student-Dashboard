import { useState } from 'react';
import Layout from '../components/Layout';
import { Sparkles, BookPlus, UserCheck, CalendarDays, Rocket, Info, ChevronRight } from 'lucide-react';

const CreateISM = () => {
  const [formData, setFormData] = useState({
    name: '',
    field: '',
    objectives: '',
    duration: '1 Semester'
  });

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">Create Independent Study Module (ISM)</h1>
            <p className="text-sm text-gray-500">Design your own learning path under academic supervision.</p>
          </div>
          <button className="px-6 py-3 bg-gray-900 text-white rounded-2xl text-xs font-black tracking-widest hover:bg-gray-800 transition-all flex items-center">
            VIEW GUIDELINES
            <ChevronRight className="w-4 h-4 ml-2" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-8">
              <div className="flex items-center space-x-4 mb-2">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <BookPlus className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-gray-800">Module Definition</h3>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Step 1 of 3</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">ISM Module Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Advanced Neural Architectures"
                    className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-primary/20 outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Academic Field</label>
                  <select 
                    className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-primary/20 outline-none transition-all appearance-none"
                    value={formData.field}
                    onChange={(e) => setFormData({...formData, field: e.target.value})}
                  >
                    <option value="">Select Field</option>
                    <option>Computer Science</option>
                    <option>Data Science</option>
                    <option>Robotics</option>
                    <option>Bioinformatics</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Learning Objectives</label>
                <textarea 
                  rows="4"
                  placeholder="What do you aim to achieve with this module?"
                  className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-primary/20 outline-none transition-all resize-none"
                  value={formData.objectives}
                  onChange={(e) => setFormData({...formData, objectives: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-50">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Proposed Supervisor</label>
                  <div className="relative">
                    <UserCheck className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                    <input type="text" placeholder="Faculty Name" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-primary/20 outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Study Duration</label>
                  <div className="relative">
                    <CalendarDays className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                    <select className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-primary/20 outline-none transition-all appearance-none">
                      <option>1 Semester</option>
                      <option>Full Year</option>
                      <option>Summer Session</option>
                    </select>
                  </div>
                </div>
              </div>

              <button className="w-full py-5 bg-primary text-white rounded-[1.5rem] text-xs font-black tracking-[0.2em] hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 flex items-center justify-center">
                PROPOSE MODULE
                <Rocket className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10 space-y-6">
              <h3 className="text-sm font-black text-primary uppercase tracking-[0.2em] flex items-center">
                <Sparkles className="w-5 h-5 mr-2" />
                Why Create an ISM?
              </h3>
              <div className="space-y-4">
                {[
                  { title: 'Tailored Learning', desc: 'Focus on niche topics not covered in standard curriculum.' },
                  { title: 'Research Ready', desc: 'Build a foundation for future graduate-level research.' },
                  { title: 'Industry Edge', desc: 'Develop specialized skills highly valued by top employers.' },
                ].map((benefit, i) => (
                  <div key={i} className="space-y-1">
                    <p className="text-xs font-black text-primary">{benefit.title}</p>
                    <p className="text-[11px] text-primary/70 font-medium leading-relaxed">{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center">
                <Info className="w-4 h-4 mr-2 text-primary" />
                Quick Requirements
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 mr-3" />
                  <p className="text-[11px] font-bold text-gray-600">Must be in Junior or Senior year</p>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 mr-3" />
                  <p className="text-[11px] font-bold text-gray-600">Department Head approval required</p>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 mr-3" />
                  <p className="text-[11px] font-bold text-gray-600">Max 2 ISMs per degree</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CreateISM;
