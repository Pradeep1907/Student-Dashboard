import { useState } from 'react';
import Layout from '../components/Layout';
import { Globe, Plane, Landmark, GraduationCap, MapPin, Calendar, CheckCircle2, Info } from 'lucide-react';

const SummerAbroadApplication = () => {
  const [selectedUni, setSelectedUni] = useState(null);

  const partnerUniversities = [
    { id: 1, name: 'University of Oxford', location: 'United Kingdom', duration: '6 Weeks', fee: '$4,500', courses: ['Literature', 'History', 'Politics'] },
    { id: 2, name: 'Stanford University', location: 'USA', duration: '8 Weeks', fee: '$6,200', courses: ['Entrepreneurship', 'AI', 'Design Thinking'] },
    { id: 3, name: 'National University of Singapore', location: 'Singapore', duration: '4 Weeks', fee: '$3,800', courses: ['Global Business', 'Tech Innovation'] },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div className="relative h-64 rounded-[3rem] overflow-hidden bg-gray-900 group">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent z-10" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050335392-93851179428c?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-50 group-hover:scale-105 transition-transform duration-1000" />
          <div className="relative z-20 p-12 h-full flex flex-col justify-center">
            <h1 className="text-4xl font-black text-white mb-2">Semester & Summer Abroad</h1>
            <p className="text-gray-300 text-lg max-w-xl font-medium">Expand your horizons with our global partner network. Applications for Summer 2024 are now open.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-black text-gray-800 flex items-center">
              <Landmark className="w-6 h-6 mr-2 text-primary" />
              Partner Institutions
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {partnerUniversities.map((uni) => (
                <div 
                  key={uni.id}
                  onClick={() => setSelectedUni(uni)}
                  className={`bg-white p-8 rounded-[2.5rem] border transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between group ${
                    selectedUni?.id === uni.id ? 'border-primary ring-1 ring-primary/10' : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-primary/5 transition-colors">
                        <GraduationCap className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-gray-800">{uni.name}</h3>
                        <div className="flex items-center text-xs text-gray-400 font-bold uppercase tracking-widest">
                          <MapPin className="w-3 h-3 mr-1" />
                          {uni.location}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {uni.courses.map((course, i) => (
                        <span key={i} className="px-3 py-1 bg-gray-50 text-gray-500 text-[10px] font-black rounded-lg">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-6 md:mt-0 flex items-center space-x-8">
                    <div className="text-right">
                      <div className="flex items-center text-gray-400 text-[10px] font-black uppercase tracking-widest justify-end">
                        <Calendar className="w-3 h-3 mr-1" />
                        Duration
                      </div>
                      <p className="text-sm font-black text-gray-800">{uni.duration}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Program Fee</p>
                      <p className="text-sm font-black text-primary">{uni.fee}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm sticky top-24">
              <h3 className="text-xl font-black text-gray-800 mb-6 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-primary" />
                Quick Apply
              </h3>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Current CGPA</label>
                  <input type="text" value="3.85" disabled className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl text-sm font-bold text-gray-800" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Preferred Destination</label>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center">
                    {selectedUni ? (
                      <p className="text-sm font-black text-gray-800">{selectedUni.name}</p>
                    ) : (
                      <p className="text-xs text-gray-400 font-medium">Select a university from the list</p>
                    )}
                  </div>
                </div>

                <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 flex items-start space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                  <p className="text-[11px] text-primary/70 font-medium leading-relaxed">You meet the eligibility criteria for all listed programs.</p>
                </div>

                <button 
                  disabled={!selectedUni}
                  className="w-full py-4 bg-primary text-white rounded-2xl text-xs font-black tracking-[0.2em] hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  START APPLICATION
                </button>

                <div className="flex items-center justify-center space-x-2 text-gray-400">
                  <Globe className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Global Scholars Program</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-[2rem] space-y-4">
              <h4 className="text-xs font-black text-gray-800 uppercase tracking-widest flex items-center">
                <Info className="w-4 h-4 mr-2 text-primary" />
                Deadlines
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-gray-500">Summer 2024</span>
                  <span className="text-red-500">Dec 15, 2023</span>
                </div>
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-gray-500">Fall 2024</span>
                  <span className="text-gray-400">Mar 30, 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SummerAbroadApplication;
