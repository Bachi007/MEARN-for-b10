import axios from "axios";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

function Login(){
    
    var [username,setUsername]=useState("");
    var [password,setPassword]=useState("");
    var navigate=useNavigate();
    var handleSubmit =async (e)=>{
        e.preventDefault();
        var response= await  axios.post("http://localhost:4300/users/login",{username,password});
        console.log(response.data);
        localStorage.setItem("user",JSON.stringify(response.data))
       if(response.data.role=="user")  navigate("/user/home")
    }

    return (<>
        <div className="container">
            <div className="row d-flex justify-content-center">
                <div className="col-md-4">
                    <h1>Login</h1>
                    <form action="" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">Username</label>
                            <input type="text" className="form-control" onChange={(e)=>setUsername(e.target.value)} value={username} name="" id="username" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">Password</label>
                            <input type="password" className="form-control" onChange={(e)=>setPassword(e.target.value)} value={password} name="" id="password" />
                        </div>
                        <div className="form-group">
                            <button className="btn btn-primary" type="submit">Login</button>
                            <button className="btn btn-danger" type="reset">Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        
    </>)

}
export default Login;