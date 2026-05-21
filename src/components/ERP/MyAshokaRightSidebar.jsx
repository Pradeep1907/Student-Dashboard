import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Heart, 
  Download, 
  Edit3, 
  QrCode,
  ShieldCheck,
  FileText,
  Smartphone,
  ChevronRight,
  Info,
  Calendar,
  Sparkles,
  Zap
} from 'lucide-react';
import { useDashboard } from '../../hooks/useDashboard';

const MyAshokaRightSidebar = () => {
  const { student } = useDashboard();

  const documents = [
    { label: 'University Policies', icon: ShieldCheck },
    { label: 'Academic Forms', icon: FileText },
    { label: 'Hostel Guidelines', icon: MapPin },
    { label: 'Medical Protocols', icon: Heart },
    { label: 'Leave Applications', icon: Calendar }
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-right duration-700">
      {/* Premium Student Identity Card */}
      <div className="bg-white rounded-[3rem] border border-gray-100 shadow-xl shadow-gray-200/40 overflow-hidden group">
        <div className="bg-primary h-32 relative overflow-hidden">
           <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -mr-16 -mt-16 blur-2xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full -ml-12 -mb-12 blur-xl" />
           </div>
           <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 w-28 h-28 rounded-[2rem] border-4 border-white bg-white overflow-hidden shadow-2xl transition-transform group-hover:scale-105 duration-500">
              <img src={student?.avatar} alt="Profile" className="w-full h-full object-cover" />
           </div>
           <button className="absolute top-6 right-6 p-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-white backdrop-blur-md transition-all">
              <Edit3 className="w-4 h-4" />
           </button>
        </div>

        <div className="pt-20 pb-10 px-10 text-center space-y-8">
           <div>
              <div className="inline-flex items-center px-4 py-1.5 bg-primary/5 text-primary rounded-full text-[9px] font-black uppercase tracking-widest border border-primary/10 mb-4">
                 <ShieldCheck className="w-3.5 h-3.5 mr-2" /> Verified Profile
              </div>
              <h3 className="text-2xl font-black text-gray-800 uppercase tracking-tighter leading-none">{student?.name}</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.25em] mt-2">ID: {student?.id}</p>
           </div>

           <div className="grid grid-cols-1 gap-5 text-left border-y border-gray-50 py-8">
              <div className="flex items-center text-xs font-bold text-gray-500">
                 <div className="p-2 bg-gray-50 rounded-xl mr-4 group-hover:bg-primary/5 transition-colors">
                    <Calendar className="w-4 h-4 text-primary opacity-60" />
                 </div>
                 <span className="text-gray-800">12 June, 2004</span>
              </div>
              <div className="flex items-center text-xs font-bold text-gray-500">
                 <div className="p-2 bg-gray-50 rounded-xl mr-4 group-hover:bg-primary/5 transition-colors">
                    <Mail className="w-4 h-4 text-primary opacity-60" />
                 </div>
                 <span className="text-gray-800 truncate">{student?.email || 'alex.j@ashoka.edu.in'}</span>
              </div>
              <div className="flex items-start text-xs font-bold text-gray-500 leading-tight">
                 <div className="p-2 bg-gray-50 rounded-xl mr-4 group-hover:bg-primary/5 transition-colors shrink-0">
                    <MapPin className="w-4 h-4 text-primary opacity-60" />
                 </div>
                 <span className="text-gray-800">Tower 3, Room 405, Ashoka Campus, Sonipat</span>
              </div>
           </div>

           <div className="space-y-4">
              <div className="bg-gray-50 p-5 rounded-[1.5rem] flex items-center justify-between group/qr cursor-pointer hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all border border-transparent hover:border-gray-100">
                 <div className="flex items-center">
                    <div className="p-3 bg-white rounded-2xl shadow-sm group-hover/qr:bg-primary/5 transition-colors">
                       <QrCode className="w-8 h-8 text-gray-400 group-hover/qr:text-primary transition-colors" />
                    </div>
                    <div className="ml-4 text-left">
                       <p className="text-[11px] font-black text-gray-800 uppercase">Digital ID</p>
                       <p className="text-[9px] text-gray-400 uppercase font-black">Scan for access</p>
                    </div>
                 </div>
                 <ChevronRight className="w-5 h-5 text-gray-300 group-hover/qr:translate-x-1 transition-transform" />
              </div>
              <button className="w-full flex items-center justify-center py-4 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:shadow-2xl hover:scale-[1.02] transition-all active:scale-95">
                 <Download className="w-4 h-4 mr-2" /> Download Identity
              </button>
           </div>
        </div>
      </div>

      {/* Vault - Documents & Manuals */}
      <div className="bg-white rounded-[3rem] border border-gray-100 shadow-xl shadow-gray-200/40 overflow-hidden">
        <div className="bg-gray-800 px-10 py-6 flex items-center justify-between relative overflow-hidden">
          <div className="flex items-center relative z-10">
             <FileText className="w-5 h-5 mr-3 text-white opacity-70" />
             <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Institutional Vault</h3>
          </div>
          <Zap className="w-8 h-8 text-white/5 absolute -right-2 -bottom-2 rotate-12" />
        </div>
        <div className="p-6 grid grid-cols-1 gap-2">
          {documents.map((doc, i) => (
            <a key={i} href="#" className="flex items-center justify-between px-5 py-4 rounded-[1.25rem] hover:bg-primary/5 transition-all group border border-transparent hover:border-primary/10">
              <div className="flex items-center">
                 <doc.icon className="w-4 h-4 mr-4 text-gray-300 group-hover:text-primary transition-colors" />
                 <span className="text-[11px] font-black uppercase tracking-widest text-gray-500 group-hover:text-gray-800 transition-colors">{doc.label}</span>
              </div>
              <Download className="w-4 h-4 text-gray-200 opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all" />
            </a>
          ))}
        </div>
      </div>

      {/* App Discovery */}
      <div className="bg-gradient-to-br from-primary to-blue-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
         <div className="relative z-10 space-y-8">
            <div className="flex items-center space-x-4">
               <div className="p-3 bg-white/10 rounded-[1.25rem] backdrop-blur-md">
                  <Smartphone className="w-6 h-6" />
               </div>
               <h4 className="text-sm font-black uppercase tracking-[0.2em] leading-tight">University Mobile App</h4>
            </div>
            <div className="space-y-3">
               <button className="w-full bg-white text-primary py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center hover:bg-blue-50 transition-all shadow-xl active:scale-95">
                  App Store
               </button>
               <button className="w-full bg-white/10 border border-white/20 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center hover:bg-white/20 transition-all active:scale-95">
                  Google Play
               </button>
            </div>
            <div className="flex justify-center">
               <div className="bg-white p-4 rounded-[2rem] group-hover:scale-110 transition-transform duration-700 shadow-2xl">
                  <QrCode className="w-24 h-24 text-primary" />
               </div>
            </div>
         </div>
         <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40 blur-3xl" />
      </div>
    </div>
  );
};

export default MyAshokaRightSidebar;
