import Layout from '../components/Layout';
import { LifeBuoy, Phone, Mail, MessageSquare, ShieldQuestion, FileQuestion, ChevronRight } from 'lucide-react';

const StudentSupportHub = () => {
  const contacts = [
    { title: 'IT Support', icon: Phone, value: '+1 (555) 012-3456', desc: 'Hardware, Software & Portal issues' },
    { title: 'Academic Office', icon: Mail, value: 'academics@university.edu', desc: 'Transcripts, Registration & Credits' },
    { title: 'Counseling', icon: MessageSquare, value: 'Book an Appointment', desc: 'Mental Health & Wellness' },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div className="bg-primary rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-primary/20">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl font-black mb-4 tracking-tight">How can we help you today?</h1>
            <p className="text-white/70 text-lg leading-relaxed mb-6">
              Welcome to the Student Support Hub. Whether you're facing technical difficulties, 
              need academic guidance, or just want to talk, we're here for you.
            </p>
            <div className="relative max-w-md">
              <ShieldQuestion className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-primary" />
              <input 
                type="text" 
                placeholder="Search for help articles..." 
                className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl text-gray-800 text-sm border-0 focus:ring-0"
              />
            </div>
          </div>
          <LifeBuoy className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 text-white/5 -mr-20" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contacts.map((c, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
              <div className="p-4 bg-primary/5 text-primary rounded-2xl mb-4">
                <c.icon className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-800 mb-1">{c.title}</h3>
              <p className="text-xs text-gray-400 mb-4">{c.desc}</p>
              <button className="w-full py-2.5 bg-gray-50 text-primary text-sm font-bold rounded-xl hover:bg-primary hover:text-white transition-all">
                {c.value}
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center">
            <FileQuestion className="w-5 h-5 mr-2 text-primary" /> Frequently Asked Questions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'How to reset my portal password?',
              'Where can I download my fee receipt?',
              'How to apply for an official transcript?',
              'What is the process for course withdrawal?',
            ].map((q, i) => (
              <a key={i} href="#" className="p-4 rounded-2xl border border-gray-50 hover:border-primary/20 hover:bg-primary/5 transition-all text-sm font-bold text-gray-600 flex justify-between items-center group">
                {q}
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default StudentSupportHub;
