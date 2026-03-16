function AdminLogin(){
return (
    <>
   <div className="bg-blue-300 min-h-screen w-full flex justify-center items-center">
    <div className="bg-amber-50 min-h-96 w-90 rounded-2xl flex flex-col items-center gap-4 p-6">
        <h1 className="text-center pt-6 text-2xl font-bold">Login Page</h1>
        <label className="self-start p-1" >Email</label>
        <input className="border p-2 rounded w-full px-2" type="email" placeholder="Email"/>
        <label className="self-start p-1">Password</label>
        <input className="border p-2 rounded w-full" type="password" placeholder="Password"/>
        <div>
            <button className= "text-white bg-blue-600 w-60 p-2 rounded-3xl hover:bg-blue-400 hover:text-white">Login</button>
        </div>
    </div>
   </div>
    </>
)
}
export default AdminLogin;