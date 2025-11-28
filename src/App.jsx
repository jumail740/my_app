// import React from "react";
// import './App.css';
// import Navbar from "./components/nav.jsx";



// import { useMemo, useState } from "react";




// function myApp(){
//   return(
  
//     <div className="content">
//     <Navbar name="Jumail"></Navbar>
//       <h1>Welcome to React</h1>
//       <p>This is a demo of react </p>
//     </div>
//   );
// }
// export default myApp;


// import { Component } from "react";
// import  './App.css';
// // import Navbar from "./components/nav.jsx";
// import Count from "./components/nav.jsx";
// class App extends Component{
//   constructor(props){
//     super(props);
//     this.state={
//       count:0,
//     }
    
//   }
//   render(){
//     return(
//       <>
//       <Count></Count>
//       <div className="content">
      
//         <h1>Welcome to React</h1>
//         <p>This is a demo of react </p>
//       </div>
//       <div className="count">
//         <h2>Count:{this.state.count}</h2>
//         <button onClick={()=>{
//           this.setState({count:this.state.count+1})
//         }}>Add</button>
//       </div>
//       </>
//     )
//   }
// }
// export default App;



// import { Component } from "react";
// import './App.css';
// Mounting
// class App extends Component{
//   constructor(props){
//     super(props);
//     console.log("Constructor created");
//     this.state={count:0};
//   }
//   static getDerivedStateFromProps(props,state){
//     console.log(" Get Derived from props worked");
//     return null;
//   }
// componentDidMount(){
//   console.log("Component mounting from dom");
  
// }
// render(){
//   console.log("render worked");
  
//   return(
//    <div>
//     <h2>count:{this.state.count}</h2>
//    </div>
//   );
// }
// }
// export default App;


//Updating

// class App extends Component{
//   constructor(props){
//     super(props);
//     console.log("Constructor created");
//     this.state={count:0};
//   }
//   static getDerivedStateFromProps(props,state){
//     console.log(" Get Derived from props worked");
//     return null;
//   }
// shouldComponentUpdate(nextprops,nextstate){
//   console.log("update done succesfully");
//   return true;
  
// }
// render(){
//   console.log("render worked");
  
//   return(
//    <div>
//     <h2>count:{this.state.count}</h2>
//     <button onClick={()=>this.setState({count:this.state.count+1})   }>Increment</button>
//    </div>
//   );
// }
// }
// export default App;

//unmounting

// class App extends Component{
  
// componentDidMount(){
//   console.log("Child mounted");
//   this.timer=setInterval (()=>{
//     console.log("running interval");
    
//   },1000)
// }
// componentWillUnmount(){
//   console.log("Unmounting");
//   clearInterval(this.timer)
  
// }
// render(){
//   console.log("render worked");
  
//   return(
//    <div>
//     <h2>count</h2>

//    </div>
//   );
// }
// }
// export default App;

// useEffect

// import React, { useEffect,useState } from "react";

// function App(){
//   const [users,setUsers]=useState([])

//   useEffect(()=>{
//    async function fetchdata() {
//     const res=await fetch("https://jsonplaceholder.typicode.com/users");
//     const data= await res.json();
//     setUsers(data);
//    }
//    fetchdata();
//   },[])
//   return(
//     <div>
//       <h1>Users List</h1>
//       <ul>
//         {users.map((element)=>(<li>{element.name}</li>)
//       )}
//       </ul>
//     </div>
//   )
// }
// export default App;


// useEffect fetch 
        
          
// import React, { useEffect,useState } from "react";
// import "./App.css"
// import Naav from "./components/navvs";

// function App(){
//   const[products,setProducts]=useState([])

//   useEffect(()=>{
//       async function fetchdata(){
//       const res=await fetch("https://dummyjson.com/products");
//       const data=await res.json();
//       setProducts(data.products)
//     }
//     fetchdata();
//   },[])

//   return(
//     <div>
//       <Naav></Naav>{
    /* <div className="nav">

      <div className="head">
        <h1>ECOM</h1>
      </div>

      <div className="searchbar">
        <input type="text" id="search" placeholder="search here....."/>
      </div>

      <div className="login">
        <button className="btn">LOGIN</button>
      </div>
    </div> }*/

//     <div className="content" id="contain">
//       {products.map((element)=>(
//         <div className="cards" key={element.title}>

//         <div className="imagediv">
//           <img src={element.images[0]} alt=""/>
//         </div>
        

//         <div className="item">
//           <p>{element.title}</p>
//         </div>

//         <div className="category">
//           <p>{element.category}</p>
//         </div>

//         <div className="price">
//           <p>{element.price}</p>
//         </div>
//       <button className="add-btn " onClick={()=>{

//       }}>Add</button>

//       </div>
//       ))}
//     </div>
//     </div>
//   )
// }

// export default App


// // useContext
// // import { userContext } from "./components/usercontext";
// // import Navbar from "./components/nav";

// // function App(){
// // const name="jumail";
// // return(
// //   <userContext.Provider value={name}>
// //   <Navbar></Navbar>
// //   </userContext.Provider>
// // )
// // }

// // export default App;




// import React, { useEffect,useState } from "react";

// function App(){
//   const [photos,setPhotos]=useState([])

//   useEffect(()=>{
//    async function fetchdata() {
//     const res=await fetch("https://jsonplaceholder.typicode.com/photos");
//     const data= await res.json();
//     setPhotos(data);
//    }
//    fetchdata();
//   },[])
//   return(


// <div>
// <div className="cards">
//    {photos.map((element)=>(
//     <div className="card">
//       <div className="title">
//         <h3>{element.title}</h3>
//       </div>
//       <div className="thumb">
//         <img src={element.thumbnailUrl} alt="" />
//       </div>
//       <div className="url">
//         <img src={element.url} alt="" />
//       </div>
//     </div>
//    ))}
// </div>

// </div>
//   )
// }


// export default App;

//       <h1>Users List</h1>
//       <ul>
//         {photos.map((element)=>(
// <li>{element.name}</li>)
//       )}
//       </ul>
//     </div>
//   )
// }
// export default App;

// import React, { useEffect, useState } from "react";
// // import 'nav.css';
// // import 'App.css';

// function App(){
//     const[products,setProducts]=useState=[];

//     useEffect(()=>{
//         async function Fetched() {
//             const res=await fetch("https://dummyjson.com/products");
//             const data=await res.json();
//             setProducts(data.products);
//         }
//         Fetched();
//     },[]);
//     return(
//     <>
//           <div className="content">
//             {products.map((element)=>(
// <div className="cards" key={element.title}>
//     <div className="imagediv">
//         <img src={element.images[0]} alt="" />
//     </div>
//     <div className="item">
//         <p>{element.title}</p>
//     </div>
//     <div className="category">
//           <p>{element.category}</p>
//         </div>

//         <div className="price">
//           <p>{element.price}</p>
//         </div>
//       <button className="add-btn " onClick={()=>{
      
//       }}>Add</button>

// </div>
//             ))}
//           </div>

//     </>
             
//     )

// }
// export default App;



//useca;;back
     

// import { useCallback, useState } from "react";
// import Navbar from "./components/nav";
// function App()
// {
// const [Count,setCount]=useState(0);
// const handleClick=useCallback(()=>{
//   console.log("clicked");
  
// },[]);
// return(
//   <>
//   <button onClick={()=>{setCount(Count+1)}}>Increment</button>
//   <Navbar name={handleClick}></Navbar>
//   <h1>{Count}</h1>
//   </>
// )
// }
// export default App;


//Use Memo


// import { useState,useMemo } from "react";

// function App(){
//   const [Num,setNum]=useState(5);
//   const [Show,setShow]=useState(false);
//   const expensive=useMemo(()=>{
//     console.log("Function re-rendered");
//     return (Num*2);
    
//   },[Num])
//   return(
//     <>
//     <input type="number" value={Num} onChange={(e)=>{
//       setNum(Number(e.target.value))
//     }}/>
//     <p>Double is {expensive}</p>
//     <button onClick={()=>{setShow(!Show)}}>Toggle</button>
//     <p>Show is {Show?"On":"Off"}</p>
//     </>
//   )
// }
// export default App;

//use ref
// import React,{useState,useRef} from "react";

// function App(){
//   const inputRef = useRef(0);
//   const [count,setCount]=useState(0);
//   inputRef.current+=1;

//   return(
//     <div>
//       <h1>Count:{count} </h1>
//       <h1>Rebdered:{inputRef.current}</h1>
//       <button onClick={()=>{setCount(count+1)}}>Submit</button>
//     </div>
//   )
// }
// export default App;

import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/home";
import Login from "./components/login";


function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      <Route path="/login" element={<Login></Login>}></Route>

    </Routes>
    </BrowserRouter>
  )
}


export default App;

// import axios from "axios";
// import React,{useState,useEffect} from "react";


// function App(){
//   const[products,setProducts]=useState([]);

//    useEffect(()=>{
//        async function Fetched() {
//            const res=await axios.post("https://dummyjson.com/posts/add",{
//    title: "I am in love with spmeone.",
//    userId: 5,
//            });
//            console.log(res.data);      
//            setProducts(products);
//        }
//        Fetched();
//    },[]);
//    return(
// <>

// </>
//    )
// }
// export default App;