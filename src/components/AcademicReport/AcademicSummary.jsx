import React from 'react';

const AcademicSummary = ({ summary }) => {
  return (
    <div className="border border-gray-300 bg-white mb-10 overflow-hidden shadow-sm">
      <h3 className="bg-gray-800 px-8 py-4 text-[10px] font-black uppercase tracking-[0.3em] text-white">Final Academic Performance Summary</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50 border-b border-gray-200">
              <th className="px-8 py-4 border-r border-gray-200 text-center">Total Registered Courses</th>
              <th className="px-8 py-4 border-r border-gray-200 text-center">Completed Courses</th>
              <th className="px-8 py-4 border-r border-gray-200 text-center">Pending Courses</th>
              <th className="px-8 py-4 border-r border-gray-200 text-center">Total Credits</th>
              <th className="px-8 py-4 border-r border-gray-200 text-center">Earned Credits</th>
              <th className="px-8 py-4 text-center">Current CGPA</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr>
              <td className="px-8 py-6 border-r border-gray-100 text-center font-black text-gray-700">{summary.totalCourses}</td>
              <td className="px-8 py-6 border-r border-gray-100 text-center font-black text-green-700">{summary.completedCourses}</td>
              <td className="px-8 py-6 border-r border-gray-100 text-center font-black text-amber-600">{summary.pendingCourses}</td>
              <td className="px-8 py-6 border-r border-gray-100 text-center font-black text-gray-700">{summary.totalCredits}</td>
              <td className="px-8 py-6 border-r border-gray-100 text-center font-black text-gray-700">{summary.earnedCredits}</td>
              <td className="px-8 py-6 text-center font-black text-blue-800 text-lg">{summary.cgpa}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AcademicSummary;
