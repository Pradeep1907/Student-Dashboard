import React from 'react';

const DegreeStatusTable = ({ statusData }) => {
  return (
    <div className="mb-8 border border-gray-300 bg-white">
      <h3 className="bg-gray-100 px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] border-b border-gray-300 text-gray-700">Degree / Credential Status</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50/50 border-b border-gray-200">
              <th className="px-6 py-3 border-r border-gray-200 w-16 text-center">Sr. No.</th>
              <th className="px-6 py-3 border-r border-gray-200">Category Deg. Credential</th>
              <th className="px-6 py-3 border-r border-gray-200">Acad Programme</th>
              <th className="px-6 py-3 border-r border-gray-200 text-center">No. Of Courses Completed</th>
              <th className="px-6 py-3 text-center">Credits</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {statusData.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-3 border-r border-gray-100 text-[10px] font-black text-gray-300 text-center">{idx + 1}</td>
                <td className="px-6 py-3 border-r border-gray-100 text-xs font-black text-gray-700 uppercase">{row.category}</td>
                <td className="px-6 py-3 border-r border-gray-100 text-xs font-bold text-gray-500 uppercase">{row.programme}</td>
                <td className="px-6 py-3 border-r border-gray-100 text-xs font-black text-gray-800 text-center">{row.completed}</td>
                <td className="px-6 py-3 text-xs font-black text-gray-800 text-center">{row.credits}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DegreeStatusTable;
