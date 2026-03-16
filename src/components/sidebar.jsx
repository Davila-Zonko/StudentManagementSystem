import { Link } from "react-router-dom"
function Sidebar(){
    return(
        <>
        <div className="bg-indigo-500 h-screen w-1/5 flex flex-col items-center gap-4 ">
            <h1 className="font-extrabold text-amber-50 p-4" >Admin</h1>
            <ul className="space-y-4 font-medium text-amber-100">
                <li>
                    <Link to="/dashboard">Dashboard</Link>
                </li>
                <li>
                    <Link to="/students">Students</Link>
                </li>
                <li>
                    <Link to="/teachers">Teachers</Link>
                </li>
            </ul>
        </div>

        </>
    )
}
export default Sidebar