import React from "react";
import { useNavigate } from "react-router-dom";
import './home.css';
function Home(){
    const navigate=useNavigate();
    return(
        <>
        <div className="name">
        
            <h1>HomePage</h1>
            <div className="butt">
             <button onClick={()=>{
                navigate("/login")
             }}>login</button>
             </div>
             </div>
             <div className="image">
             <img src="src/assets/Screenshot 2025-11-27 111958.png" alt="" />
             </div>
        </>
    )
}
   export default Home;
