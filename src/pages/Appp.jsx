import React from "react";

function Appp() {
  return (
    <div className="flex h-screen bg-gray-100">
      
      {/* ===== Sidebar ===== */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="h-16 flex items-center justify-center text-xl font-bold border-b border-gray-700">
          LMS Portal
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <SidebarItem text="Dashboard" />
          <SidebarItem text="My Courses" />
          <SidebarItem text="Browse Courses" />
          <SidebarItem text="Live Classes" />
          <SidebarItem text="Messages" />
          <SidebarItem text="AI Assistant" />
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button className="w-full bg-red-600 hover:bg-red-700 py-2 rounded">
            Logout
          </button>
        </div>
      </aside>

      {/* ===== Main Content ===== */}
      <div className="flex-1 flex flex-col">
        
        {/* ===== Header ===== */}
        <header className="h-16 bg-white shadow flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold">Student Dashboard</h1>

          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">Student</span>
            <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center text-white">
              A
            </div>
          </div>
        </header>

        {/* ===== Page Content ===== */}
        <main className="flex-1 p-6 overflow-y-auto">
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <StatCard title="Enrolled Courses" value="5" />
            <StatCard title="Completed Lessons" value="32" />
            <StatCard title="Pending Assignments" value="3" />
          </div>

          {/* Courses Section */}
          <h2 className="text-lg font-semibold mb-4">My Courses</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CourseCard title="MERN Stack Basics" instructor="Arif Alam" />
            <CourseCard title="AI for Beginners" instructor="John Doe" />
            <CourseCard title="Web Development Fundamentals" instructor="Jane Smith" />
          </div>

        </main>
      </div>
    </div>
  );
}

/* ===== Reusable Components ===== */

function SidebarItem({ text }) {
  return (
    <div className="px-3 py-2 rounded hover:bg-gray-700 cursor-pointer">
      {text}
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white rounded shadow p-4">
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
    </div>
  );
}

function CourseCard({ title, instructor }) {
  return (
    <div className="bg-white rounded shadow hover:shadow-lg transition p-4">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-gray-500 mt-1">
        Instructor: {instructor}
      </p>
      <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded">
        View Course
      </button>
    </div>
  );
}

export default Appp;
