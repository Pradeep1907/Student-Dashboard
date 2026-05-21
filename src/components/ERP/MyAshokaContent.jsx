import React from 'react';
import { 
  Bookmark, 
  Share2, 
  Calendar, 
  MapPin, 
  User, 
  Clock,
  ArrowRight,
  Info,
  ChevronRight,
  ChevronLeft,
  GraduationCap,
  Sparkles
} from 'lucide-react';

const EventCard = ({ event }) => (
  <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/40 overflow-hidden group hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row">
    {/* Event Image */}
    <div className="md:w-80 h-64 md:h-auto relative overflow-hidden shrink-0">
      <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
      <div className="absolute top-6 left-6">
         <span className="bg-white text-primary px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg">
           {event.category}
         </span>
      </div>
    </div>
    
    {/* Event Details */}
    <div className="flex-1 p-10 space-y-6">
      <div className="flex justify-between items-start">
         <h3 className="text-2xl font-black text-gray-800 leading-tight group-hover:text-primary transition-colors line-clamp-2 uppercase tracking-tighter">{event.title}</h3>
         <div className="flex items-center space-x-2">
            <button className="p-3.5 bg-gray-50 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-2xl transition-all shadow-sm"><Bookmark className="w-4 h-4" /></button>
            <button className="p-3.5 bg-gray-50 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-2xl transition-all shadow-sm"><Share2 className="w-4 h-4" /></button>
         </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-10 py-6 border-y border-gray-50">
         <div className="flex items-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
            <User className="w-4 h-4 mr-3 text-primary opacity-60" />
            <span className="truncate text-gray-600">{event.speaker}</span>
         </div>
         <div className="flex items-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
            <Calendar className="w-4 h-4 mr-3 text-primary opacity-60" />
            <span className="text-gray-600">{event.date}</span>
         </div>
         <div className="flex items-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
            <Clock className="w-4 h-4 mr-3 text-primary opacity-60" />
            <span className="text-gray-600">{event.time}</span>
         </div>
         <div className="flex items-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
            <MapPin className="w-4 h-4 mr-3 text-primary opacity-60" />
            <span className="truncate text-gray-600">{event.venue}</span>
         </div>
      </div>

      <p className="text-sm text-gray-500 leading-relaxed font-medium italic">
        {event.description}
      </p>

      <div className="pt-2">
         <button className="flex items-center px-12 py-4 bg-primary text-white rounded-[1.25rem] text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:shadow-2xl hover:-translate-y-0.5 transition-all active:scale-95 group/btn">
            Reserve Entry
            <ArrowRight className="w-4 h-4 ml-3 group-hover/btn:translate-x-2 transition-transform" />
         </button>
      </div>
    </div>
  </div>
);

const MyAshokaEventFeed = () => {
  const events = [
    {
      id: 1,
      title: 'Physics Seminar: Quantum Entanglement in Modern Computing',
      category: 'Academic',
      speaker: 'Dr. Robert Oppenheimer',
      date: 'May 20, 2026',
      time: '11:00 AM - 12:30 PM',
      venue: 'AC-01 Auditorium',
      description: 'An exploration of quantum mechanics applications in next-generation computing architectures and cryptographic protocols.',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 2,
      title: 'Air Quality Analytics: Urban Impact Assessment',
      category: 'Research',
      speaker: 'Prof. Sarah Miller',
      date: 'May 22, 2026',
      time: '02:00 PM - 04:00 PM',
      venue: 'Online @ Zoom',
      description: 'Findings of the study on urban pollution trends and their impact on respiratory health systems across the NCR region.',
      image: 'https://images.unsplash.com/photo-1532187863486-abf51ad9f69d?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 3,
      title: 'Linguistics ELT Seminar Series: Modern Theories',
      category: 'Humanities',
      speaker: 'Dr. Noam Chomsky',
      date: 'May 25, 2026',
      time: '09:00 AM - 10:30 AM',
      venue: 'L-201 Seminar Hall',
      description: 'A look at the evolution of language acquisition theories and the impact of artificial intelligence on linguistics.',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      {/* Featured Announcement Slider */}
      <div className="bg-primary rounded-[3rem] p-12 text-white shadow-2xl shadow-primary/20 relative overflow-hidden group">
         <div className="relative z-10 space-y-6 max-w-2xl">
            <div className="inline-flex items-center px-4 py-1.5 bg-white/10 rounded-full text-[9px] font-black uppercase tracking-widest backdrop-blur-md border border-white/20">
               <Sparkles className="w-3.5 h-3.5 mr-2 text-blue-300" />
               Institutional Spotlight
            </div>
            <div className="space-y-3">
               <h2 className="text-5xl font-black tracking-tighter leading-none uppercase">myAshoka Portal</h2>
               <p className="text-xl text-white/80 font-medium tracking-tight leading-relaxed">Integrated gateway for campus administration, research initiatives, and residential community life.</p>
            </div>
            <div className="flex items-center space-x-3 pt-4">
               <div className="h-1.5 w-12 bg-white rounded-full transition-all"></div>
               <div className="h-1.5 w-2 bg-white/20 rounded-full hover:bg-white/40 cursor-pointer"></div>
               <div className="h-1.5 w-2 bg-white/20 rounded-full hover:bg-white/40 cursor-pointer"></div>
            </div>
         </div>
         {/* Abstract background elements */}
         <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/10 transition-all duration-1000" />
         <GraduationCap className="absolute -bottom-10 -right-10 w-64 h-64 text-white/5 group-hover:rotate-12 transition-transform duration-1000" />
      </div>

      {/* Announcements List */}
      <div className="space-y-10">
        <div className="flex items-center justify-between px-2">
           <div className="flex items-center space-x-4">
              <div className="w-2 h-8 bg-primary rounded-full shadow-lg shadow-primary/20" />
              <h3 className="text-sm font-black text-gray-800 uppercase tracking-[0.4em]">Campus Feed</h3>
           </div>
           <div className="flex items-center space-x-3">
              <button className="p-2.5 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-primary hover:shadow-md transition-all"><ChevronLeft className="w-5 h-5" /></button>
              <button className="p-2.5 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-primary hover:shadow-md transition-all"><ChevronRight className="w-5 h-5" /></button>
           </div>
        </div>

        <div className="space-y-12">
          {events.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        
        <div className="text-center pt-8">
           <button className="px-12 py-4 bg-gray-50 text-gray-400 rounded-[1.25rem] text-[10px] font-black uppercase tracking-[0.25em] hover:bg-white hover:text-primary hover:shadow-xl transition-all border border-transparent hover:border-primary/10">
              Load Previous Records
           </button>
        </div>
      </div>
    </div>
  );
};

export default MyAshokaEventFeed;
