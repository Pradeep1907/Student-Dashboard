import Layout from '../components/Layout';
import { Megaphone, Search, Filter, Calendar, Bell, ChevronRight, Pin } from 'lucide-react';

const Announcement = () => {
  const announcements = [
    { id: 1, title: 'Final Examination Schedule Released', date: 'Oct 12, 2023', category: 'Exam', priority: 'High', content: 'The final examination schedule for the Fall 2023 semester is now available on the portal. Please review your specific course dates.' },
    { id: 2, title: 'Campus Wi-Fi Maintenance', date: 'Oct 10, 2023', category: 'IT Support', priority: 'Medium', content: 'Expect intermittent connectivity issues this Sunday between 02:00 AM and 06:00 AM due to scheduled maintenance.' },
    { id: 3, title: 'Guest Lecture: Future of AI', date: 'Oct 08, 2023', category: 'Event', priority: 'Low', content: 'Join us for an insightful session with industry experts on the evolving landscape of Artificial Intelligence.' },
    { id: 4, title: 'Holiday Notice: University Day', date: 'Oct 05, 2023', category: 'General', priority: 'High', content: 'The University will remain closed on Oct 15th in celebration of University Foundation Day.' },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight flex items-center">
              <Megaphone className="w-8 h-8 mr-3 text-primary" />
              University Announcements
            </h1>
            <p className="text-sm text-gray-500">Stay updated with the latest news, notices, and events from the university.</p>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-primary shadow-sm transition-all">
              <Bell className="w-5 h-5" />
            </button>
            <button className="px-6 py-2.5 bg-primary text-white rounded-2xl text-sm font-bold hover:shadow-lg hover:shadow-primary/25 transition-all">
              Mark all as read
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search announcements..." 
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-primary/10 outline-none shadow-sm"
            />
          </div>
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Filter className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <select className="pl-12 pr-8 py-3 bg-white border border-gray-100 rounded-2xl text-sm font-medium text-gray-700 appearance-none outline-none focus:ring-2 focus:ring-primary/10 shadow-sm cursor-pointer min-w-[140px]">
                <option>All Categories</option>
                <option>Exam</option>
                <option>IT Support</option>
                <option>Event</option>
              </select>
            </div>
          </div>
        </div>

        {/* Announcements List */}
        <div className="space-y-4">
          {announcements.map((a) => (
            <div key={a.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group cursor-pointer relative overflow-hidden">
              <div className="flex flex-col md:flex-row md:items-start gap-6 relative z-10">
                <div className="min-w-[80px] flex flex-col items-center justify-center p-3 bg-gray-50 rounded-2xl group-hover:bg-primary group-hover:text-white transition-colors">
                  <Calendar className="w-5 h-5 mb-1 opacity-60" />
                  <span className="text-[10px] font-black uppercase text-center leading-tight">
                    {a.date.split(',')[0]}
                  </span>
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest ${
                      a.priority === 'High' ? 'bg-red-50 text-danger' : 
                      a.priority === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-primary'
                    }`}>
                      {a.priority} Priority
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{a.category}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-primary transition-colors">{a.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-3xl">{a.content}</p>
                </div>

                <div className="flex items-center space-x-2 self-start md:self-center">
                  <button className="p-2 text-gray-300 hover:text-primary transition-colors">
                    <Pin className="w-5 h-5" />
                  </button>
                  <ChevronRight className="w-6 h-6 text-gray-200 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </div>
              
              {/* Decorative side accent */}
              <div className={`absolute top-0 left-0 w-1.5 h-full ${
                a.priority === 'High' ? 'bg-danger' : 
                a.priority === 'Medium' ? 'bg-amber-400' : 'bg-primary'
              }`} />
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Announcement;
