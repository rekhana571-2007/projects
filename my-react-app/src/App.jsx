// // // // function App()
// // // // {
// // // //   return(
// // // //     <div classNAme="box">
      
      
// // // //       {/* Top Contact Bar */}
// // // //       <div className="top-bar">
// // // //         <div className="contact-info">
// // // //           <span>📞 +213 123 456 789</span>
// // // //           <span>✉ contact@email.com</span>
// // // //         </div>

// // // //         <div className="social-icons">
// // // //           <span>f</span>
// // // //           <span>🌐︎</span>
// // // //           <span>🅾</span>
// // // //           <span>◉</span>
// // // //         </div>
// // // //       </div>

// // // //       {/* Navigation Bar */}
// // // //       <nav className="navbar">

// // // //         <div className="logo">
// // // //           Root<span></span>
// // // //         </div>

// // // //         <ul>
// // // //           <li><a href="#home" className="active">HOME</a></li>
// // // //           <li><a href="#about">ABOUT</a></li>
// // // //           <li><a href="#services">SERVICES</a></li>
// // // //           <li><a href="#blog">BLOG</a></li>
// // // //           <li><a href="#contact">CONTACT</a></li>
// // // //         </ul>

// // // //       </nav>

// // // //       {/* Welcome Section */}
// // // //       <section className="hero" id="home">

// // // //         <div className="hero-content">

// // // //           <h1>WELCOME</h1>

// // // //           <p>
// // // //             Lorem ipsum dolor sit amet consectetur adipisicing elit.
// // // //             Maiores laborum minus molestiae.
// // // //           </p>

// // // //           <div className="buttons">

// // // //             <button
// // // //               className="learn-btn"
// // // //               onClick={() =>
// // // //                 document.getElementById("about").scrollIntoView({
// // // //                   behavior: "smooth"
// // // //                 })
// // // //               }
// // // //             >
// // // //               Learn More
// // // //             </button>

// // // //             <button
// // // //               className="contact-btn"
// // // //               onClick={() => alert("Thank you for contacting us!")}
// // // //             >
// // // //               Contact Us
// // // //             </button>

// // // //           </div>

// // // //         </div>

// // // //       </section>

// // // //       {/* Our Company Section */}
// // // //       <section className="company" id="about">

// // // //         <h2>
// // // //           <span>Our</span> Company
// // // //         </h2>

// // // //         <div className="underline"></div>

// // // //         <p>
// // // //           Individualized quality care that meets the total needs
// // // //           of the patient Individualized quality care that
// // // //           meets the total.
// // // //         </p>

// // // //       </section>

// // // //       <footer>
// // // //         © {new Date().getFullYear()} Root. All Rights Reserved.
// // // //       </footer>

// // // //     </div>
// // // //   );
// // // // }

// // // // export default App;
// // // // import Home from"./components/Home";
// // // // import About from"./components/About";
// // // // import Contact from"./components/Contact";
// // // // function App()
// // // // {
// // // //   return(
// // // //     <>
// // // //     <Home name="sharmila"/>
// // // //     <About name="website"/>
// // // //     <Contact name="12234567"/>
// // // //     </>
  
// // // //   );
// // // // }
// // // // export default App;

// // // import Product_detail from"./components/Product_detail";
// // // function App()
// // // {
// // //   return(
// // //     <>
// // //     <Product_detail name="mobile"/>
// // //     <Price name="20,000"/>
// // //     <modal name="t2x 5g"/>
// // //     <colour name="Blue"/>
// // //     <storage name="128GB"/> 
// // //     </>
  
// // //   );
// // // }
// // // export default App;
// // import{useState}from"react";
// // function App()
// // {
// //   const[count,setCount]=useState(0);
// //   return(
// //     <div>
// //       <h1>Counter:{count}</h1>
// //       <button onClick={()=>setCount(count+1)}>increment</button>
// //       <button onClick={()=>setCount(count-1)}>decrement</button>
// //       <button onClick={()=>setCount(0)}>reset</button>

// //     </div>
// //   );
// // }
// // export default App;
// // import React,{useState}from"react";
// //  function App()
// //  {
// //      const[Color,setColor]=useState("white");
// //      return(
// //      <div style={{backgroundColor:Color,padding:"150px"}}>
// //       <h1>color changing application</h1>
// //       <button onClick={()=>setColor("red")}>Red</button>
// //       <button onClick={()=>setColor("blue")}>Blue</button>
// //       <button onClick={()=>setColor("green")}>green</button>
// //       <button onClick={()=>setColor("pink")}>pink</button>
// //      </div>
// //      );
// //     }
// //     export default App;

// //     import{useState}from"react";
// // function App()
// // {
// //   const[show,setShow]=useState(false);
// //   return(
// //     <div>
// //       <input type={show?"text":"password"}placeholder="Enter password"/>
// //       <button onClick={()=>setShow(!show)}>{show?"hide":"show"}</button>
  

// //      </div>
// //      );
// //    }
// //    export default App;

//     import{useState}from"react";
// function App()
// {
//   const[name,setName]=useState("");
//   return(
//     <div>
//       <h2>onChange example</h2>
//       <input type="text" 
//       onChange={(e)=>{setName(e.target.value)}}
//       placeholder="Enter your name:"/>
//       <h3>Hello {name}</h3>
//     </div>
//     );   }
//    export default App;
// function App()
// {
//   function handleSubmit(e)
//   {
//     e.preventDefault();
//     alert("submitted successfully");
//   }
//   return(
//     <form onSubmit={handleSubmit}>
//       <input type="text"placeholder="Enter name"/><br/>
//  <input type="text"placeholder="Enter class"/><br/>
//   <input type="text"placeholder="Enter age"/> 

//       <button type="submit">submit</button>
//     </form>
//   );
// }
// export default App;

//useEffect hook
// import react,{useState,useEffect}from"react";
// function App()
// {
//   const[count,setCount]=useState(0);
//   useEffect(()=>{
//     document.title="Count:"+count;
//   },[count]);
//   return(
//     <div>
      
//       <div> 
//       <img src="images.jpg" alter="photo"width="100"/><br/>
//       <button onClick={()=>setCount(count+1,count-1)}>quantity=100</button><br/>
//       <button onClick={()=>setCount(count+1)}>+</button>
//       Add
//        <button onClick={()=>setCount(count-1)}>-</button>
//       </div>
//       <div>
//         <img src="123.webp" alter="photo"width="100"/><br/>
//       <button onClick={()=>setCount(count+1)}>+</button>
//       Add
//       <button onClick={()=>setCount(count-1)}>-</button>
//       </div>
//       <div>
//         <img src="12.jpg" alter="photo"width="100"/><br/>
//       <button onClick={()=>setCount(count+1)}>+</button>
//       Add
//       <button onClick={()=>setCount(count-1)}>-</button>
//       </div>
//  <h2>Add to cart:{count}</h2>
//       </div>

//   );
// }
// export default App;



     //pass/fail
// function App()
// {
//   const grade=100;
//   if(grade==100){
//      return<h2>full mark</h2>;
//   }
  
//    else if(grade>=90){
//      return<h2>Grade A</h2>;
//   }
//   else if(grade>=75){
//      return<h2>Grade B</h2>;
//   }
//   else if(grade>=50){
//      return<h2>Grade C</h2>;
//   }
//   else{
//     return<h2>fail</h2>;
//   }
// }
// export default App;

   //discount

// function App()
// {
//   const amount=5000;
 
  
//     if(amount>=5000){
//      return<h2>30% Discount</h2>;
//   }
//   else if(amount>=3000){
//      return<h2>20% Discount</h2>;
//   }
//   else if(amount>=1000){
//      return<h2>10% Discount</h2>;
//   }
//   else{
//     return<h2>No Discount</h2>;
//   }
// }
// export default App;


//    function App()
// {
//   const[show,setShow]=useState(false);
//   return(
//     <div>
//       <input type={show?"text":"password"}placeholder="Enter password"/>
//       <button onClick={()=>setShow(!show)}>{show?"hide":"show"}</button>
  

//      </div>
//      );
//    }
//    export default App;


// import React, { useState } from "react";

// function App() {
//   const [show, setShow] = useState(false);
//   const [password, setPassword] = useState("");
//   const [strength, setStrength] = useState("");

//   const checkPassword = (value) => {
//     setPassword(value);

//     if (value.length === 0) {
//       setStrength("");
//     }
//     else if (value.length < 6) {
//       setStrength("Weak");
//     }
//     else if (
//       value.length >= 6 &&
//       /[A-Z]/.test(value) &&
//       /[0-9]/.test(value) &&
//       /[^A-Za-z0-9]/.test(value)
//     ) {
//       setStrength("Strong");
//     }
//     else {
//       setStrength("Medium");
//     }
//   };

//   return (
//     <div>
//       <h2>Password Strength Checker</h2>

//       <input
//         type={show ? "text" : "password"}
//         placeholder="Enter password"
//         value={password}
//         onChange={(e) => checkPassword(e.target.value)}
//       />

//       <button onClick={() => setShow(!show)}>
//         {show ? "Hide" : "Show"}
//       </button>

//       <h3>
//         Password Strength:
//         <span
//           style={{
//             color:
//               strength === "Weak"
//                 ? "red"
//                 : strength === "Medium"
//                 ? "orange"
//                 : strength === "Strong"
//                 ? "green"
//                 : "black"
//           }}
//         >
//           {" "}{strength}
//         </span>
//       </h3>
//     </div>
//   );
// }

// export default App;

// import{BrowserRouter,Routes,Route,Link}from"react-router-dom";
// import Home from "./components/Home";
// import About from "./components/About";
// import Contact from "./components/Contact";
// import Login from "./components/Login";
// function App(){
//   return(
//     <BrowserRouter>
//     <nav>
//       <Link to="/">Home</Link>|
//        <Link to="/about">About</Link>|
//         <Link to="/contact">Contact</Link>|
//          <Link to="/login">Login</Link>|
//       </nav>
//       <Routes>
//         <Route path="/"element={<Home/>}/>
//         <Route path="/About"element={<About/>}/>
//         <Route path="/Contact"element={<Contact/>}/>
//         <Route path="/Login"element={<Login/>}/>
//       </Routes>
//       </BrowserRouter>
//   );
// }
// export default App;

// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Product from "./pages/Product";
// import Login from "./pages/Login";
// import Cart from "./pages/Cart";

// import { CartProvider } from "./context/CartContext";

// export default function App() {
//   return (
//     <CartProvider>
//       <BrowserRouter>
//         <Navbar />

//         <Routes>
//           <Route path="/" Element={<Home />} />
//           <Route path="/Product/:id" element={<Product />} />
//           <Route path="/Login" element={<Login />} />
//           <Route path="/Cart" element={<Cart />} />
//         </Routes>
//       </BrowserRouter>
//     </CartProvider>
//   );
// }
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Product from "./pages/Product";
import Login from "./pages/Login";
import Cart from "./pages/Cart";

import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/Product/:id" element={<Product />} />

          <Route path="/Login" element={<Login />} />

          <Route path="/Cart" element={<Cart />} />

        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
