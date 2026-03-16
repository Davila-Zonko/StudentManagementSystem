import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import TeachersForm from "../components/TeacherForm";

function Teachers() {
    const [showForm, setShowForm] = useState(false);
    const [editMode, setEditMode] = useState(false);  // FIX: renamed seEditMode → setEditMode (consistent)
    const [teachers, setTeachers] = useState([]);
    const [tdata, setTdata] = useState({});

    // FIX: load teachers from the API instead of using hardcoded static data
    const getTeachers = async () => {
        const re = await fetch("http://localhost:5500/teacher", {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        const data = await re.json();
        setTeachers(data);
    };

    useEffect(() => {
        getTeachers();
    }, []);

    const deleteTeacher = async (id) => {
        const re = await fetch(`http://localhost:5500/teacher/${id}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" }
        });
        const data = await re.json();
        console.log(data);
        getTeachers();
    };

    const singleTeacher = async (id) => {
        const re = await fetch(`http://localhost:5500/teacher/${id}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        const data = await re.json();
        setTdata(data);
        setEditMode(true);
        setShowForm(true);
    };

    return (
        <>
            <div className="flex h-screen bg-gray-400">
                <Sidebar />
                <div className="flex-1 flex flex-col">
                    <div className="bg-gray-200 h-32 flex justify-between items-center p-5">
                        <h1 className="font-extrabold">Teachers</h1>
                        <button onClick={() => {
                            setEditMode(false);
                            setShowForm(true);
                        }} className="bg-blue-600 rounded-3xl p-2 text-amber-50 hover:bg-blue-700">
                            Add Teachers
                        </button>
                    </div>
                    <div className="bg-white shadow p-4 text-gray-800 flex-1 overflow-auto">
                        <h2 className="text-lg font-semibold mb-3">Teachers</h2>
                        <table className="w-full text-left table-auto border-collapse">
                            <thead>
                                <tr className="text-sm text-gray-600 border-b">
                                    <th className="py-2 px-2">Sr. No</th>
                                    <th className="py-2 px-2">Name</th>
                                    <th className="py-2 px-2">Email</th>
                                    <th className="py-2 px-2">Gender</th>
                                    <th className="py-2 px-2">Mobile</th>
                                    <th className="py-2 px-2">Address</th>
                                    <th className="py-2 px-2 text-center">Edit</th>
                                    <th className="py-2 px-2 text-center">Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* FIX: now maps over real API data instead of hardcoded array */}
                                {teachers.map((t, i) => (
                                    <tr key={t._id} className={i % 2 === 0 ? "bg-gray-100" : ""}>
                                        <td className="py-2 px-2">{i + 1}</td>
                                        <td className="py-2 px-2">{t.name}</td>
                                        <td className="py-2 px-2">{t.email}</td>
                                        <td className="py-2 px-2">{t.gender}</td>
                                        <td className="py-2 px-2">{t.mobile}</td>
                                        <td className="py-2 px-2">{t.address}</td>
                                        <td className="py-2 px-2 text-center">
                                            <button onClick={() => singleTeacher(t._id)} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                                                Edit
                                            </button>
                                        </td>
                                        <td className="py-2 px-2 text-center">
                                            <button onClick={() => deleteTeacher(t._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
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
                <TeachersForm
                    onclose={() => {
                        setShowForm(false);
                        setEditMode(false);
                    }}
                    isedit={editMode}
                    tdata={tdata}
                    reload={getTeachers}
                />
            ) : null}
        </>
    );
}

export default Teachers;
