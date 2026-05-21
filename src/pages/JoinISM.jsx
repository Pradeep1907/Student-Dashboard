import { useState } from 'react';
import Layout from '../components/Layout';
import { Search, Users, User, ArrowRight, Filter, Bookmark } from 'lucide-react';

const JoinISM = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const mockISMs = [
    { id: 1, title: 'Quantum Computing Algorithms', leader: 'Alice Johnson', members: 2, capacity: 5, field: 'Physics / CS' },
    { id: 2, title: 'Sustainable Urban Planning', leader: 'Bob Smith', members: 4, capacity: 6, field: 'Architecture' },
    { id: 3, title: 'Ethical AI in Healthcare', leader: 'Charlie Brown', members: 1, capacity: 3, field: 'Data Science' },
    { id: 4, title: 'Deep Learning for Finance', leader: 'Diana Prince', members: 3, capacity: 4, field: 'Economics' },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">Join an ISM</h1>
            <p className="text-sm text-gray-500 font-medium">Collaborate with peers on student-led independent study modules.</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search modules..."
                className="pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all shadow-sm w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-primary transition-all shadow-sm">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockISMs.map((ism) => (
            <div key={ism.id} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all group">
              <div className="flex justify-between items-start mb-6">
                <span className="px-3 py-1 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest rounded-lg">
                  {ism.field}
                </span>
                <button className="text-gray-300 hover:text-primary transition-colors">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-xl font-black text-gray-800 mb-4 group-hover:text-primary transition-colors">{ism.title}</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-sm text-gray-500 font-medium">
                  <User className="w-4 h-4 mr-3 text-gray-400" />
                  Lead: {ism.leader}
                </div>
                <div className="flex items-center text-sm text-gray-500 font-medium">
                  <Users className="w-4 h-4 mr-3 text-gray-400" />
                  {ism.members} / {ism.capacity} Members Joined
                </div>
                <div className="w-full bg-gray-50 h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-1000"
                    style={{ width: `${(ism.members / ism.capacity) * 100}%` }}
                  />
                </div>
              </div>

              <button className="w-full py-4 bg-gray-50 text-gray-800 rounded-2xl text-xs font-black tracking-widest group-hover:bg-primary group-hover:text-white transition-all flex items-center justify-center">
                REQUEST TO JOIN
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-gray-900 rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <h3 className="text-2xl font-black">Don't see a module for you?</h3>
            <p className="text-gray-400 text-sm font-medium">Propose your own Independent Study Module and lead a group of peers.</p>
          </div>
          <button className="px-8 py-4 bg-primary text-white rounded-2xl text-xs font-black tracking-widest hover:scale-105 transition-all shadow-lg shadow-primary/20">
            CREATE NEW ISM
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default JoinISM;
