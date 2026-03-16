import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLogin from "./components/adminLogin";
import Sidebar from "./components/sidebar";
import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import Dashboard from "./pages/dashboard";
import StudentsForm from "./components/StudentsForm";
import Assigment from "./components/Assigment";
import Appp from "./pages/Appp";

function App() {


  return (

    <BrowserRouter>
    <Routes>
    <Route  path="/" element={<AdminLogin/>}/> 
    <Route  path="/sidebar" element={<Sidebar/>}/> 
    <Route  path="/students" element={<Students/>}/> 
    <Route  path="/teachers" element={<Teachers/>}/>
    <Route  path="/dashboard" element={<Dashboard/>}/>
    <Route  path="/studentsForm" element={<StudentsForm/>}/>
    <Route  path="/assigment" element={<Assigment/>}/>
     <Route  path="/appp" element={<Appp/>}/>
    </Routes>
    </BrowserRouter>

  )
}

export default App;