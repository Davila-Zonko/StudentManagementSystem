import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import StudentsForm from "../components/StudentsForm";

function Students() {
    const [showForm, setShowForm] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [students, setStudents] = useState([]);
    const [sdata, setsdata] = useState({});

    const getStudents = async () => {
        const re = await fetch("http://localhost:5500/student", {
            method: "GET",
            headers: { "Content-Type": "application/json" }  // FIX: lowercase 'application/json'
        });
        const data = await re.json();
        setStudents(data);
    };

    useEffect(() => {
        getStudents();
    }, []);

    const deleteStudent = async (id) => {
        const re = await fetch(`http://localhost:5500/student/${id}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" }
        });
        const data = await re.json();
        console.log(data);
        getStudents();
    };

    // FIX: setsdata(data) — was called with no argument, so edit form had no data
    const singleStudent = async (id) => {
        const re = await fetch(`http://localhost:5500/student/${id}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        const data = await re.json();
        setsdata(data);  // FIX: pass fetched data to state
        setEditMode(true);
        setShowForm(true);
    };

    return (
        <>
            <div className="flex h-screen bg-gray-400">
                <Sidebar />
                <div className="flex-1 flex flex-col">
                    <div className="bg-gray-200 h-32 flex justify-between items-center p-5">
                        <h1 className="font-extrabold">Students</h1>
                        <button onClick={getStudents}>Refresh</button>
                        <button onClick={() => {
                            setEditMode(false);
                            setShowForm(true);
                        }} className="bg-blue-600 rounded-3xl p-2 text-amber-50 hover:bg-blue-700">
                            Add Students
                        </button>
                    </div>
                    <div className="bg-white shadow p-4 text-gray-800 flex-1 overflow-auto">
                        <h2 className="text-lg font-semibold mb-3">Students</h2>
                        <table className="w-full text-left table-auto border-collapse">
                            <thead>
                                <tr className="text-sm text-gray-600 border-b">
                                    <th className="py-2 px-2">Sr. No</th>
                                    <th className="py-2 px-2">Teacher Id</th>
                                    <th className="py-2 px-2">Name</th>
                                    <th className="py-2 px-2">Email</th>
                                    <th className="py-2 px-2">CT Name</th>
                                    <th className="py-2 px-2">Class</th>
                                    <th className="py-2 px-2">Mobile</th>
                                    <th className="py-2 px-2 text-center">Edit</th>
                                    <th className="py-2 px-2 text-center">Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((s, i) => (
                                    <tr key={s._id} className={i % 2 === 0 ? "bg-gray-100" : ""}>
                                        <td className="py-2 px-2">{i + 1}</td>
                                        <td className="py-2 px-2">{s.teacherId}</td>
                                        <td className="py-2 px-2">{s.name}</td>
                                        <td className="py-2 px-2">{s.email}</td>
                                        <td className="py-2 px-2">{s.CTname}</td>
                                        <td className="py-2 px-2">{s.class}</td>
                                        <td className="py-2 px-2">{s.mobile}</td>
                                        {/* FIX: Edit button now calls singleStudent(id) to load data first */}
                                        <td className="py-2 px-2 text-center">
                                            <button onClick={() => singleStudent(s._id)} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                                                Edit
                                            </button>
                                        </td>
                                        <td className="py-2 px-2 text-center">
                                            <button onClick={() => deleteStudent(s._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {showForm ? (
                <StudentsForm
                    edit={editMode}
                    reload={getStudents}
                    sdata={sdata}
                    onclose={() => {
                        setShowForm(false);
                        setEditMode(false);
                    }}
                />
            ) : null}
        </>
    );
}

export default Students;
