import { useState } from "react";

function Login({setIsLogged}){

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const [showPassword,setShowPassword]=useState(false);

const handleLogin=()=>{

if(email==="" || password===""){
alert("Fill all fields");
return;
}
setIsLogged(true);
};

return(

<div className="login-container">

<div className="login-box">

<h2>Login</h2>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<div className="password-box">

<input
type={showPassword ? "text":"password"}
placeholder="Enter Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={()=>
setShowPassword(!showPassword)
}
>

{showPassword ? "Hide":"Show"}

</button>

</div>

<button
className="login-btn"
onClick={handleLogin}
>

Login

</button>

</div>

</div>

);

}

export default Login;