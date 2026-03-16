import { useEffect } from "react";

function Assigment(){ 
    useEffect(()=>{
        let d = document.querySelectorAll(".mm div");
        d.forEach((div)=>{
            div.addEventListener('click',function(){
                d.forEach((div)=>{
                    div.style.border = "none"
                })
                //ataching border to every box
                this.style.border="3px solid white"
            })
        })

    },[])
    
    
    
    
    
    return(
        <>
        <div className="h-screen w-screen bg-blue-300 flex justify-center items-center">
            <div className="mm h-6/12 w-9/12 bg-amber-300 flex items-center justify-center gap-2 rounded-tl-2xl rounded-br-2xl [&>div]:w-60 [&>div]:h-60" >
            <div className="bg-emerald-600"></div>
            <div className="bg-orange-400"></div>
            <div className="bg-purple-500"></div>
            <div className="bg-blue-600"></div>
            </div>

        </div>
        </>
    )
}
export default Assigment;