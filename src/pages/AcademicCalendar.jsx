import Layout from '../components/Layout';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const AcademicCalendar = () => {
  const events = [
    { date: 'May 15', title: 'Term Paper Submission', type: 'Academic' },
    { date: 'May 22', title: 'Annual Cultural Fest', type: 'Event' },
    { date: 'June 01', title: 'End Semester Examinations Begin', type: 'Exam' },
    { date: 'June 15', title: 'Summer Break Starts', type: 'Holiday' },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Academic Calendar</h1>
          <div className="flex items-center space-x-2 bg-white p-2 rounded-xl border border-gray-100 shadow-sm">
            <button className="p-1 hover:bg-gray-50 rounded-lg"><ChevronLeft className="w-5 h-5 text-gray-400" /></button>
            <span className="text-sm font-bold text-gray-800 px-4">May 2026</span>
            <button className="p-1 hover:bg-gray-50 rounded-lg"><ChevronRight className="w-5 h-5 text-gray-400" /></button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="grid grid-cols-7 gap-2 text-center mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div key={d} className="text-[10px] font-bold text-gray-400 uppercase">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 31 }, (_, i) => (
                <div 
                  key={i} 
                  className={`h-20 p-2 border border-gray-50 rounded-2xl text-xs font-bold transition-all hover:border-primary/20 cursor-pointer ${
                    i + 1 === 13 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-800'
                  }`}
                >
                  {i + 1}
                  {i + 1 === 15 && <div className="mt-1 w-2 h-2 bg-danger rounded-full mx-auto"></div>}
                  {i + 1 === 22 && <div className="mt-1 w-2 h-2 bg-success rounded-full mx-auto"></div>}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-6">Upcoming Events</h3>
              <div className="space-y-6">
                {events.map((e, i) => (
                  <div key={i} className="flex items-start">
                    <div className="min-w-[50px] text-center mr-4">
                      <p className="text-[10px] font-bold text-gray-400 uppercase">{e.date.split(' ')[0]}</p>
                      <p className="text-lg font-black text-primary leading-none">{e.date.split(' ')[1]}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-800">{e.title}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        e.type === 'Exam' ? 'bg-red-50 text-danger' : 
                        e.type === 'Holiday' ? 'bg-orange-50 text-orange-600' : 
                        'bg-blue-50 text-primary'
                      }`}>{e.type}</span>
                    </div>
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

export default AcademicCalendar;
