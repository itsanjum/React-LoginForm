import React from "react";
import Login from "./Login";

var isLoggedIn = false; // Change this to true to see the conditional rendering in action
const currentTime = new Date(2025 ,8,1,18).getHours();
console.log(currentTime);
// function renderConditionally() {
//     if (isLoggedIn === true){
//         return  <h1>Hello</h1>
//     }else{
//         return (
//             <div>
//                 <Login />
//             </div>
//         );
//     }
 
//     }

function App() {
  return (
    <div className="container"> {

        isLoggedIn ?<h1>Hello</h1> : <Login />

        //Ternary Operator
        // isLoggedIn ? <h1>Hello</h1> : <Login />
        //And Operator
//currentTime > 12 && <h1>Why are you still working </h1> 
        }</div>
  );
}

export default App;
