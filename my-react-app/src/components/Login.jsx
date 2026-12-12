// import React from "react";
// const Login=(props)=>
// {
//     return(
//         <div>Login: {props.name}</div>
//     )
// }
// export default Login;
export default function Login() {
  return (
    <div>
      <h1>Login Page</h1>

      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button>Login</button>
    </div>
  );
}