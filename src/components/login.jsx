// import React from "react";
// import './login.css'
// function Login(){
// return(
//     <>
//     <div className="form">
//         <p>Sign in</p>
//         <div className="username">
//             <input type="text" placeholder="username"/>
//         </div>
//         <div className="pass">
//             <input type="text" placeholder="Password" />
//         </div>

//     </div>
//     </>
// )
// }
// export default Login;

import { useNavigate } from "react-router-dom";
import "./login.css"

const Login=()=>{
    const navigate=useNavigate();
    return(
        <>
  <div className="form">
      <div className="login-card">

      <div className="head">
        <p>LOGIN</p>      
      </div>

      <div className="username">
        <input type="email" placeholder="Username" />
      </div>

      <div className="pass">
        <input type="password" placeholder="Password"/>
      </div>

      <div className="forget">
        <p><a href="">Forget Password?</a></p>
      </div>

      <div className="login-btn">
        <button>Login</button>
      </div>

      <div className="create">
        <p>Don't have an account?</p>
        <p><a href=""> Create one</a></p>
      </div>
    
    </div>
    </div>
  
    </>
    )
}

export default Login;