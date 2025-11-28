// import React, { useState } from "react";
// import './nav.css'

// function Navbar(props){
//    return(
      
//     <div className="naav">
//       <h2>{props.name}</h2>
//      <h2>Naav</h2>
//      <img src="src/assets/react.svg" alt="" />
// </div>
//    );
   
// }
// export default Navbar;
// function Count(){
//    const [Count,setCount]=useState(0);
//    return(
//       <>
//       <div className="naav">
//        {/* <h2>{props.name}</h2> */}
//       <h2>Naav</h2>
//       <img src="src/assets/react.svg" alt="" />
  
      
//          <h2>Count in nav: {Count}</h2>
//          <button onClick={()=>{
//             setCount(Count+1)
//          }}>ADD in Nav</button>
      
//       </div>
//       </>
//    )
// }

// export default Count;
// import { useContext } from "react";
// import { userContext } from "./usercontext";

// function Navbar(){
//    const name=useContext(userContext);
//    return(
//       <h1>Welcome {name}</h1>
//    )
// }
// export default Navbar;
import React from "react";
import { useCallback } from "react";


const Navbar=React.memo(({name})=>{
console.log("child rendered");
return (
    <button onClick={name}>ChildButton</button>
)
})
export default Navbar;