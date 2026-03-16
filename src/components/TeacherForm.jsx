import { useState, useEffect } from "react";

function TeachersForm({ onclose, isedit, tdata, reload }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [gender, setGender] = useState("");
    const [mobile, setMobile] = useState("");
    const [address, setAddress] = useState("");

    // FIX: pre-fill fields when editing a teacher (form had no state at all before)
    useEffect(() => {
        if (isedit && tdata) {
            setName(tdata.name || "");
            setEmail(tdata.email || "");
            setGender(tdata.gender || "");
            setMobile(tdata.mobile || "");
            setAddress(tdata.address || "");
        }
    }, [isedit, tdata]);

    // FIX: added POST logic (Save button was completely non-functional)
    const addTeacher = async (e) => {
        e.preventDefault();
        const re = await fetch("http://localhost:5500/teacher", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, gender, mobile, address })
        });
        const data = await re.json();
        console.log(data);
        reload();
        onclose();
    };

    // FIX: added PUT logic for edit mode
    const updateTeacher = async (e) => {
        e.preventDefault();
        const re = await fetch(`http://localhost:5500/teacher/${tdata._id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, gender, mobile, address })
        });
        const data = await re.json();
        console.log(data);
        reload();
        onclose();
    };

    return (
        <>
            <div className="fixed top-0 left-0 h-screen w-screen flex justify-center items-center bg-black/30">
                <div className="bg-gray-300 w-150 h-130 flex flex-col gap-2 px-4 text-black-600">
                    <h1 className="font-bold text-3xl text-center mt-2">
                        {isedit ? "Edit Teacher" : "Add Teacher"}
                    </h1>
                    <label>Name</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="enter name" className="p-2 border-2 rounded" />
                    <label>Email</label>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="text" placeholder="enter email address" className="p-2 border-2 rounded" />
                    <label>Gender</label>
                    <input value={gender} onChange={(e) => setGender(e.target.value)} type="text" placeholder="gender" className="p-2 border-2 rounded" />
                    <label>Mobile</label>
                    <input value={mobile} onChange={(e) => setMobile(e.target.value)} type="text" placeholder="mobile number" className="p-2 border-2 rounded" />
                    <label>Address</label>
                    <input value={address} onChange={(e) => setAddress(e.target.value)} type="text" placeholder="enter address" className="p-2 border-2 rounded" />
                    <div className="flex justify-center">
                        {/* FIX: Save button now calls the correct function */}
                        <button onClick={isedit ? updateTeacher : addTeacher} className="bg-blue-400 w-2xs h-10 p-2 rounded-3xl hover:bg-blue-600 hover:text-white">
                            Save
                        </button>
                        <button onClick={onclose} className="bg-red-500 h-10 w-8 ml-2">x</button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default TeachersForm;
