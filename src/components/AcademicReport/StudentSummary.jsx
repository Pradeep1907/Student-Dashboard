import React from 'react';

const StudentSummary = ({ student }) => {
  return (
    <div className="border border-gray-300 p-6 mb-6 bg-white shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <div className="flex border-b border-gray-100 pb-2">
            <span className="text-[10px] font-bold text-gray-500 w-48 uppercase">Student Name</span>
            <span className="text-xs font-black text-gray-800 uppercase">{student.name}</span>
          </div>
          <div className="flex border-b border-gray-100 pb-2">
            <span className="text-[10px] font-bold text-gray-500 w-48 uppercase">Degree/Diploma</span>
            <span className="text-xs font-black text-gray-800 uppercase">{student.degree}</span>
          </div>
          <div className="flex border-b border-gray-100 pb-2">
            <span className="text-[10px] font-bold text-gray-500 w-48 uppercase">Programme Declaration</span>
            <span className="text-xs font-black text-gray-800 uppercase">{student.programme}</span>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex border-b border-gray-100 pb-2">
            <span className="text-[10px] font-bold text-gray-500 w-48 uppercase">CGPA for Major</span>
            <span className="text-xs font-black text-blue-800">{student.majorCGPA}</span>
          </div>
          <div className="flex border-b border-gray-100 pb-2">
            <span className="text-[10px] font-bold text-gray-500 w-48 uppercase">Total Credits Earned</span>
            <span className="text-xs font-black text-gray-800">{student.totalCredits}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentSummary;
