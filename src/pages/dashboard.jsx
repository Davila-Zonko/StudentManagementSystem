import React from "react";
import Sidebar from "../components/sidebar";

const studentsSample = [
  { id: 1, name: "Aman Kumar", class: "B.Tech", roll: "S101" },
  { id: 2, name: "Priya Sharma", class: "B.Sc", roll: "S102" },
  { id: 3, name: "Rahul Verma", class: "BCA", roll: "S103" },
];

const teachersSample = [
  { id: 1, name: "Mr. Singh", subject: "Maths", empId: "T201" },
  { id: 2, name: "Ms. Gupta", subject: "English", empId: "T202" },
];

export default function Dashboard() {
  const studentsCount = studentsSample.length;
  const teachersCount = teachersSample.length;

  return (

    <div className="flex h-screen bg-gray-900" >
        <Sidebar/>
        <div className="flex-1 p-6 overflow-auto">
    <div className="w-full space-y-6 text-gray-800">
      {/* Header */}
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">Simple Dashboard</h1>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-indigo-500 p-4 rounded-lg shadow flex flex-col">
          <div className="text-sm text-white">Students</div>
          <div className="text-3xl font-bold mt-2 text-white">{studentsCount}</div>
        </div>

        <div className="bg-indigo-500 p-4 rounded-lg shadow flex flex-col">
          <div className="text-sm text-white">Teachers</div>
          <div className="text-3xl font-bold mt-2 text-white">{teachersCount}</div>
        </div>
      </div>

      {/* Tables container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Students Table */}
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-medium mb-3">Students</h2>
          <table className="w-full text-left table-auto">
            <thead>
              <tr className="text-sm text-gray-600">
                <th className="py-2">#</th>
                <th className="py-2">Name</th>
                <th className="py-2">Class</th>
                <th className="py-2">Roll</th>
              </tr>
            </thead>
            <tbody>
              {studentsSample.map((s, i) => (
                <tr key={s.id} className={i % 2 === 0 ? "bg-gray-200" : ""}>
                  <td className="py-2">{i + 1}</td>
                  <td className="py-2">{s.name}</td>
                  <td className="py-2">{s.class}</td>
                  <td className="py-2">{s.roll}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Teachers Table */}
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-medium mb-3">Teachers</h2>
          <table className="w-full text-left table-auto">
            <thead>
              <tr className="text-sm text-gray-600">
                <th className="py-2">#</th>
                <th className="py-2">Name</th>
                <th className="py-2">Subject</th>
                <th className="py-2">Emp ID</th>
              </tr>
            </thead>
            <tbody>
              {teachersSample.map((t, i) => (
                <tr key={t.id} className={i % 2 === 0 ? "bg-gray-200" : ""}>
                  <td className="py-2">{i + 1}</td>
                  <td className="py-2">{t.name}</td>
                  <td className="py-2">{t.subject}</td>
                  <td className="py-2">{t.empId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    </div>
    </div>
    
  );
}
