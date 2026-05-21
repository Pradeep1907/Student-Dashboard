import React from 'react';

const SemesterReportTable = ({ semester, courses, gpa, creditsEarned, cgpa }) => {
  return (
    <div className="mb-10 border border-gray-300 bg-white">
      <div className="bg-gray-100 px-8 py-4 border-b border-gray-300 flex justify-between items-center">
        <h4 className="text-sm font-black text-gray-800 uppercase tracking-widest">{semester}</h4>
        <span className="text-[9px] font-black bg-white border border-gray-200 px-3 py-1 rounded text-gray-400">SESSION RECORD</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50 border-b border-gray-200">
              <th className="px-8 py-3 border-r border-gray-200 w-16 text-center">Sr. No.</th>
              <th className="px-8 py-3 border-r border-gray-200">Code</th>
              <th className="px-8 py-3 border-r border-gray-200">Title</th>
              <th className="px-8 py-3 border-r border-gray-200 text-center">Credits Registered</th>
              <th className="px-8 py-3 border-r border-gray-200 text-center">Grade</th>
              <th className="px-8 py-3 border-r border-gray-200 text-center">Credits Earned</th>
              <th className="px-8 py-3 text-center">Grade Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-xs">
            {courses.map((course, idx) => (
              <tr key={idx} className="hover:bg-gray-50/50">
                <td className="px-8 py-3 border-r border-gray-100 text-center text-gray-300 font-bold">{idx + 1}</td>
                <td className="px-8 py-3 border-r border-gray-100 font-black text-primary uppercase">{course.code}</td>
                <td className="px-8 py-3 border-r border-gray-100 font-bold text-gray-700 uppercase">{course.title}</td>
                <td className="px-8 py-3 border-r border-gray-100 text-center font-bold text-gray-500">{course.registered}</td>
                <td className="px-8 py-3 border-r border-gray-100 text-center font-black text-gray-800">{course.grade}</td>
                <td className="px-8 py-3 border-r border-gray-100 text-center font-black text-gray-800">{course.earned}</td>
                <td className="px-8 py-3 text-center font-black text-gray-800">{course.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-gray-50 px-10 py-5 border-t border-gray-200 flex justify-end space-x-12">
        <div className="text-center">
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">GPA</p>
          <p className="text-sm font-black text-blue-800">{gpa}</p>
        </div>
        <div className="text-center">
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Semester Credits Earned</p>
          <p className="text-sm font-black text-gray-800">{creditsEarned}</p>
        </div>
        <div className="text-center">
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">CGPA</p>
          <p className="text-sm font-black text-gray-800">{cgpa}</p>
        </div>
      </div>
    </div>
  );
};

export default SemesterReportTable;
