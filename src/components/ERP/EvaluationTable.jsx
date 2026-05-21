import React from 'react';

const EvaluationTable = ({ students, onMarksChange, onResetRow, onSaveRow }) => {
  const maxLimits = {
    internal: 20,
    assignment: 20,
    quiz: 10,
    midTerm: 20,
    endTerm: 30
  };

  return (
    <div className="border border-gray-300 bg-white mb-6 overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[1000px]">
        <thead>
          <tr className="bg-gray-100 text-[10px] font-black uppercase tracking-widest border-b border-gray-300">
            <th className="px-4 py-3 border-r border-gray-300">Sr. No.</th>
            <th className="px-4 py-3 border-r border-gray-300">Student ID</th>
            <th className="px-4 py-3 border-r border-gray-300">Student Name</th>
            <th className="px-4 py-3 border-r border-gray-300 text-center">Internal (20)</th>
            <th className="px-4 py-3 border-r border-gray-300 text-center">Assignment (20)</th>
            <th className="px-4 py-3 border-r border-gray-300 text-center">Quiz (10)</th>
            <th className="px-4 py-3 border-r border-gray-300 text-center">Mid-Term (20)</th>
            <th className="px-4 py-3 border-r border-gray-300 text-center">End-Term (30)</th>
            <th className="px-4 py-3 border-r border-gray-300 text-center">Total (100)</th>
            <th className="px-4 py-3 border-r border-gray-300 text-center">Grade</th>
            <th className="px-4 py-3 border-r border-gray-300 text-center">Status</th>
            <th className="px-4 py-3 text-center">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {students.map((student, idx) => (
            <tr key={student.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-2 text-xs font-bold text-gray-500 border-r border-gray-200 text-center">{idx + 1}</td>
              <td className="px-4 py-2 text-xs font-black text-gray-700 border-r border-gray-200 uppercase">{student.id}</td>
              <td className="px-4 py-2 text-xs font-bold text-gray-800 border-r border-gray-200">{student.name}</td>
              
              {['internal', 'assignment', 'quiz', 'midTerm', 'endTerm'].map(field => (
                <td key={field} className="px-2 py-2 border-r border-gray-200">
                  <input 
                    type="number"
                    value={student[field]}
                    max={maxLimits[field]}
                    min="0"
                    onChange={(e) => onMarksChange(student.id, field, e.target.value)}
                    className={`w-full p-1 text-center text-xs font-black border ${student[field] > maxLimits[field] ? 'border-red-500 bg-red-50' : 'border-gray-300'} outline-none focus:border-blue-500`}
                  />
                </td>
              ))}

              <td className="px-4 py-2 text-xs font-black text-blue-700 border-r border-gray-200 text-center bg-blue-50/30">
                {student.total}
              </td>
              <td className="px-4 py-2 text-xs font-black border-r border-gray-200 text-center">
                <span className={`px-2 py-0.5 border ${student.grade === 'F' ? 'text-red-600 border-red-200 bg-red-50' : 'text-green-700 border-green-200 bg-green-50'}`}>
                  {student.grade}
                </span>
              </td>
              <td className="px-4 py-2 text-[10px] font-bold text-gray-400 border-r border-gray-200 text-center uppercase">
                {student.status}
              </td>
              <td className="px-4 py-2 text-center whitespace-nowrap">
                <div className="flex items-center justify-center space-x-1">
                   <button onClick={() => onSaveRow(student.id)} className="px-2 py-1 bg-green-700 text-white text-[10px] font-black uppercase border border-green-800 hover:bg-green-800">Save</button>
                   <button onClick={() => onResetRow(student.id)} className="px-2 py-1 bg-gray-100 text-gray-600 text-[10px] font-black uppercase border border-gray-300 hover:bg-gray-200">Reset</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EvaluationTable;
