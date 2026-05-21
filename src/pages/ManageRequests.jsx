import Layout from '../components/Layout';
import { Plus, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

const ManageRequests = () => {
  const requests = [
    { id: 'REQ-001', title: 'Bonafide Certificate', date: 'May 10, 2026', status: 'Approved', type: 'Document' },
    { id: 'REQ-002', title: 'Hostel Room Change', date: 'May 12, 2026', status: 'Pending', type: 'Facility' },
    { id: 'REQ-003', title: 'Fee Extension Request', date: 'May 05, 2026', status: 'Rejected', type: 'Finance' },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Manage Requests</h1>
          <button className="flex items-center px-4 py-2 bg-primary text-white text-sm font-bold rounded-xl hover:bg-opacity-90 transition-all shadow-lg shadow-primary/20">
            <Plus className="w-4 h-4 mr-2" /> New Request
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                  <th className="px-6 py-4">Request ID</th>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Submitted Date</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {requests.map((req) => (
                  <tr key={req.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-xs font-bold text-primary">{req.id}</td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-800">{req.title}</td>
                    <td className="px-6 py-4 text-xs text-gray-500 font-medium">{req.date}</td>
                    <td className="px-6 py-4">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">{req.type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold ${
                        req.status === 'Approved' ? 'bg-green-50 text-success' : 
                        req.status === 'Pending' ? 'bg-yellow-50 text-yellow-600' : 
                        'bg-red-50 text-danger'
                      }`}>
                        {req.status === 'Approved' && <CheckCircle2 className="w-3 h-3 mr-1.5" />}
                        {req.status === 'Pending' && <Clock className="w-3 h-3 mr-1.5" />}
                        {req.status === 'Rejected' && <AlertCircle className="w-3 h-3 mr-1.5" />}
                        {req.status}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ManageRequests;
