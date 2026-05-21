import Layout from '../components/Layout';
import { Globe, ExternalLink, ShieldCheck, Zap } from 'lucide-react';

const Moodle = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-12 text-center space-y-8">
        <div className="inline-flex p-6 bg-orange-100 text-orange-600 rounded-3xl mb-4">
          <Globe className="w-16 h-16" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl font-black text-gray-800 tracking-tight">Accessing Moodle LMS</h1>
          <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">
            Your learning management system is hosted on a secure external portal. 
            Click the button below to sign in automatically with your university credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl mx-auto pt-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center text-left">
            <div className="p-3 bg-blue-50 text-primary rounded-xl mr-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800">SSO Enabled</h3>
              <p className="text-xs text-gray-400">Secure single sign-on</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center text-left">
            <div className="p-3 bg-green-50 text-success rounded-xl mr-4">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800">Auto-sync</h3>
              <p className="text-xs text-gray-400">Course progress updated</p>
            </div>
          </div>
        </div>

        <div className="pt-8">
          <button className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:scale-105 transition-all shadow-xl shadow-primary/20">
            Open Moodle Portal <ExternalLink className="w-5 h-5 ml-3" />
          </button>
          <p className="mt-6 text-xs text-gray-400">
            Redirecting to: <span className="underline">https://moodle.university.edu/dashboard</span>
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Moodle;
