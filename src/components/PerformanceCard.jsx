import { Download, TrendingUp, Sparkles, Target } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { useDashboard } from '../hooks/useDashboard';

const data = [
  { name: 'Sem 1', gpa: 3.6 },
  { name: 'Sem 2', gpa: 3.7 },
  { name: 'Sem 3', gpa: 3.8 },
  { name: 'Sem 4', gpa: 3.85 },
];

const PerformanceCard = () => {
  const { performance } = useDashboard();

  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden group">
      <div className="flex justify-between items-center mb-8 relative z-10">
        <div>
          <h3 className="text-gray-800 font-black tracking-tight">Academic Growth</h3>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Semester-wise Trend</p>
        </div>
        <div className="flex items-center text-success text-[10px] font-black bg-green-50 px-3 py-1.5 rounded-xl uppercase tracking-widest">
          <TrendingUp className="w-3.5 h-3.5 mr-2" />
          {performance?.trend}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8 relative z-10">
        <div className="bg-gray-50/50 p-6 rounded-3xl border border-gray-100 flex flex-col justify-between">
          <div className="p-2 bg-primary/10 text-primary w-fit rounded-xl mb-4">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Current CGPA</p>
            <p className="text-3xl font-black text-primary">{performance?.cgpa}</p>
          </div>
        </div>
        <div className="bg-gray-50/50 p-6 rounded-3xl border border-gray-100 flex flex-col justify-between">
          <div className="p-2 bg-amber-50 text-amber-500 w-fit rounded-xl mb-4">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Batch Rank</p>
            <p className="text-xl font-black text-gray-800">{performance?.ranking}</p>
          </div>
        </div>
      </div>

      <div className="h-44 w-full mb-8 relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0B2A5B" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#0B2A5B" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" hide />
            <YAxis domain={[0, 4]} hide />
            <Tooltip 
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }}
            />
            <Area 
              type="monotone" 
              dataKey="gpa" 
              stroke="#0B2A5B" 
              fillOpacity={1} 
              fill="url(#colorGpa)" 
              strokeWidth={4}
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <button className="w-full flex items-center justify-center py-4 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-opacity-90 transition-all shadow-xl shadow-primary/20 transform hover:-translate-y-0.5 active:scale-95">
        <Download className="w-4 h-4 mr-2" />
        Generate Report
      </button>
      
      <div className="absolute top-0 right-0 w-48 h-48 bg-primary/[0.02] rounded-full -mr-24 -mt-24 blur-3xl group-hover:bg-primary/[0.05] transition-all duration-700"></div>
    </div>
  );
};

export default PerformanceCard;
