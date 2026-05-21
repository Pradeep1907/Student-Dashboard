import Layout from '../components/Layout';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Target, Award, BookOpen, ChevronRight, Zap } from 'lucide-react';

const AcademicTrackingView = () => {
  const data = [
    { name: 'Sem 1', gpa: 3.5, avg: 3.2 },
    { name: 'Sem 2', gpa: 3.8, avg: 3.3 },
    { name: 'Sem 3', gpa: 3.6, avg: 3.4 },
    { name: 'Sem 4', gpa: 3.9, avg: 3.5 },
  ];

  const stats = [
    { label: 'Current CGPA', value: '3.85', change: '+0.15', icon: TrendingUp, color: 'text-primary', bg: 'bg-primary/5' },
    { label: 'Target GPA', value: '3.95', change: '0.10 to go', icon: Target, color: 'text-danger', bg: 'bg-danger/5' },
    { label: 'Total Credits', value: '84', change: 'of 120', icon: BookOpen, color: 'text-success', bg: 'bg-success/5' },
    { label: 'Dean\'s List', value: '2', change: 'Times', icon: Award, color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Academic Tracking View</h1>
          <p className="text-sm text-gray-500">Visualizing your academic journey and performance trends.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-black text-gray-800">{stat.value}</span>
                <span className={`text-[10px] font-bold ${stat.change.includes('+') ? 'text-success' : 'text-gray-400'}`}>
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-lg font-bold text-gray-800">GPA Trend Analysis</h3>
                <p className="text-xs text-gray-400">Comparison between your GPA and Batch Average</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase">You</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gray-200 rounded-full"></div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase">Average</span>
                </div>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0B2A5B" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#0B2A5B" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} dy={10} />
                  <YAxis domain={[0, 4]} axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} />
                  <Tooltip 
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px'}}
                  />
                  <Area type="monotone" dataKey="gpa" stroke="#0B2A5B" strokeWidth={3} fillOpacity={1} fill="url(#colorGpa)" />
                  <Line type="monotone" dataKey="avg" stroke="#e2e8f0" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col">
            <h3 className="text-lg font-bold text-gray-800 mb-6">Subject Distribution</h3>
            <div className="flex-1 space-y-6">
              {[
                { name: 'Computer Science', grade: 'A', progress: 95, color: 'bg-primary' },
                { name: 'Mathematics', grade: 'A-', progress: 88, color: 'bg-blue-400' },
                { name: 'Humanities', grade: 'B+', progress: 75, color: 'bg-success' },
                { name: 'Physics', grade: 'A', progress: 92, color: 'bg-amber-400' },
              ].map((sub, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-gray-700">{sub.name}</span>
                    <span className="text-xs font-black text-primary">{sub.grade}</span>
                  </div>
                  <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden">
                    <div className={`h-full ${sub.color} rounded-full`} style={{ width: `${sub.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-8 w-full py-3 bg-gray-50 text-primary text-xs font-bold rounded-2xl hover:bg-primary hover:text-white transition-all flex items-center justify-center group">
              View Detailed Transcript <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10 flex flex-col md:flex-row items-center gap-8">
          <div className="p-4 bg-primary text-white rounded-3xl">
            <Zap className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-black text-primary mb-1">Performance Insight</h4>
            <p className="text-sm text-primary/70 leading-relaxed">
              You are currently performing in the <strong>Top 5%</strong> of your batch. Your strongest area is <strong>Systems Programming</strong>. Maintaining your current trend will likely result in a <strong>Summa Cum Laude</strong> graduation.
            </p>
          </div>
          <button className="whitespace-nowrap px-8 py-3 bg-primary text-white rounded-2xl text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">
            Generate Prediction Report
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default AcademicTrackingView;
