import React, { useState } from 'react';
import { 
  Users, 
  Users2, 
  Calendar, 
  Clock, 
  Bus, 
  ChevronDown, 
  ChevronRight,
  HelpCircle,
  FolderOpen,
  Home,
  MapPin,
  Utensils,
  Megaphone,
  CreditCard,
  Target
} from 'lucide-react';

const SidebarCard = ({ title, icon: Icon, children, color = "bg-primary" }) => (
  <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/30 overflow-hidden group/card hover:shadow-2xl transition-all duration-500">
    <div className={`${color} px-8 py-5 flex items-center justify-between relative overflow-hidden`}>
      <div className="flex items-center space-x-3 relative z-10">
         <Icon className="w-4 h-4 text-white" />
         <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-white">{title}</h3>
      </div>
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 blur-2xl" />
    </div>
    <div className="p-4 space-y-1">
      {children}
    </div>
  </div>
);

const MyAshokaSidebar = () => {
  const [shuttleOpen, setShuttleOpen] = useState(false);

  const quickLinks = [
    { label: 'Support Contacts', icon: HelpCircle },
    { label: 'Staff Directory', icon: Users },
    { label: 'Academic Calendar', icon: Calendar },
    { label: 'Ashoka Committees', icon: Users2 },
    { label: 'Pantry Roster', icon: FolderOpen },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-left duration-700">
      
      {/* Institutional Navigation */}
      <SidebarCard title="Quick Access" icon={Target}>
        {quickLinks.map((link, i) => (
          <a 
            key={i} 
            href="#" 
            className="flex items-center px-4 py-3 rounded-2xl text-[11px] font-black text-gray-400 uppercase tracking-widest hover:bg-gray-50 hover:text-primary transition-all group"
          >
            <div className="p-2 bg-gray-50 rounded-xl mr-3 group-hover:bg-primary/5 group-hover:scale-110 transition-all">
              <link.icon className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-all" />
            </div>
            {link.label}
          </a>
        ))}

        {/* Shuttle Accordion */}
        <div className="mt-2 pt-2 border-t border-gray-50">
          <button 
            onClick={() => setShuttleOpen(!shuttleOpen)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${shuttleOpen ? 'bg-primary/5 text-primary' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'}`}
          >
            <div className="flex items-center">
              <div className={`p-2 rounded-xl mr-3 transition-all ${shuttleOpen ? 'bg-white shadow-sm' : 'bg-gray-50'}`}>
                <Bus className="w-3.5 h-3.5" />
              </div>
              Shuttle
            </div>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-500 ${shuttleOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {shuttleOpen && (
            <div className="mt-2 space-y-1 px-4 animate-in slide-in-from-top-4 duration-500">
              {['Metro-Campus', 'TDI Lake Grove', 'Parker-TDI', 'White Lily'].map((s, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="flex items-center py-2.5 text-[9px] font-black text-gray-400 uppercase tracking-wider hover:text-primary transition-colors border-l-2 border-gray-100 pl-4 hover:border-primary"
                >
                  {s} Schedule
                </a>
              ))}
            </div>
          )}
        </div>
      </SidebarCard>

      {/* Residence Life */}
      <SidebarCard title="Residence Life" icon={Home} color="bg-gray-800">
        <div className="grid grid-cols-1 gap-1">
          {[
            { label: 'Hostel Management', icon: MapPin },
            { label: 'Dining Services', icon: Utensils },
            { label: 'Visitor Access', icon: Users },
            { label: 'Complaint Desk', icon: Megaphone },
            { label: 'Exit Clearance', icon: CreditCard }
          ].map((item, i) => (
            <a key={i} href="#" className="flex items-center px-4 py-3 rounded-2xl text-[11px] font-black text-gray-400 uppercase tracking-widest hover:bg-primary/5 hover:text-primary transition-all group">
              <item.icon className="w-4 h-4 mr-3 opacity-40 group-hover:opacity-100 group-hover:rotate-6 transition-all" />
              {item.label}
            </a>
          ))}
        </div>
      </SidebarCard>

      {/* Campus Map Widget */}
      <div className="bg-primary rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden group">
         <div className="relative z-10 space-y-4">
            <h4 className="text-sm font-black uppercase tracking-[0.2em]">Campus Map</h4>
            <p className="text-[10px] text-white/60 font-bold leading-relaxed">Navigate the university campus with our interactive real-time 3D map.</p>
            <button className="w-full bg-white text-primary py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:scale-105 transition-all active:scale-95">
               Open Map
            </button>
         </div>
         <MapPin className="absolute -bottom-4 -right-4 w-32 h-32 text-white/10 group-hover:scale-110 transition-transform duration-700" />
      </div>

    </div>
  );
};

export default MyAshokaSidebar;
