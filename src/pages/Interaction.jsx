import { useState } from 'react';
import Layout from '../components/Layout';
import { Send, Search, Phone, Video, Info } from 'lucide-react';

const Interaction = () => {
  const [message, setMessage] = useState('');
  
  const chats = [
    { id: 1, name: 'Dr. Arnab Kumar', lastMsg: 'The lecture slides are uploaded.', time: '10:45 AM', online: true },
    { id: 2, name: 'Math Study Group', lastMsg: 'Does anyone have the notes?', time: '09:30 AM', online: false },
    { id: 3, name: 'IT Support', lastMsg: 'Your ticket has been resolved.', time: 'Yesterday', online: true },
  ];

  return (
    <Layout>
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden flex flex-col md:flex-row h-[calc(100vh-200px)]">
        {/* Sidebar */}
        <div className="w-full md:w-80 border-r border-gray-100 flex flex-col">
          <div className="p-6 border-b border-gray-100">
            <h1 className="text-xl font-bold text-gray-800 mb-4">Messages</h1>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search messages..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-primary/10"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {chats.map((chat) => (
              <div key={chat.id} className="p-4 flex items-center hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50">
                <div className="relative mr-3">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-primary font-bold">
                    {chat.name.charAt(0)}
                  </div>
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-success border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm font-bold text-gray-800 truncate">{chat.name}</h3>
                    <span className="text-[10px] text-gray-400 font-medium">{chat.time}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{chat.lastMsg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-gray-50/30">
          <div className="p-4 md:p-6 bg-white border-b border-gray-100 flex justify-between items-center">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold mr-3 shadow-lg shadow-primary/20">
                A
              </div>
              <div>
                <h2 className="text-sm font-bold text-gray-800">Dr. Arnab Kumar</h2>
                <p className="text-[10px] text-success font-bold uppercase tracking-wider">Online</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-xl transition-all"><Phone className="w-5 h-5" /></button>
              <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-xl transition-all"><Video className="w-5 h-5" /></button>
              <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-xl transition-all"><Info className="w-5 h-5" /></button>
            </div>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            <div className="flex justify-center">
              <span className="px-3 py-1 bg-gray-100 rounded-full text-[10px] font-bold text-gray-400 uppercase">Today</span>
            </div>
            <div className="flex flex-col items-start max-w-[80%]">
              <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
                <p className="text-sm text-gray-800">Hello Alex! I've uploaded the Indus Valley lecture slides. Let me know if you have any questions.</p>
              </div>
              <span className="text-[10px] text-gray-400 mt-1 ml-1">10:45 AM</span>
            </div>
            <div className="flex flex-col items-end max-w-[80%] ml-auto">
              <div className="bg-primary p-4 rounded-2xl rounded-tr-none shadow-lg shadow-primary/20 text-white">
                <p className="text-sm">Thank you, Dr. Kumar! I'll go through them before tomorrow's class.</p>
              </div>
              <span className="text-[10px] text-gray-400 mt-1 mr-1">11:02 AM</span>
            </div>
          </div>

          <div className="p-4 md:p-6 bg-white border-t border-gray-100">
            <form className="flex items-center space-x-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message here..." 
                className="flex-1 bg-gray-50 border-0 rounded-2xl px-6 py-3 text-sm focus:ring-2 focus:ring-primary/10"
              />
              <button className="p-3 bg-primary text-white rounded-2xl hover:scale-105 transition-all shadow-lg shadow-primary/20">
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Interaction;
