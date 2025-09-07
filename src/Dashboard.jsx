import axios from "axios";
import { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

function Dashboard(){
    var navigate=useNavigate();

    var [user,setUser]=useState(null);
    useEffect(()=>{
       const fetchData=async()=>{
        var dbuser=localStorage.getItem("user");
         if(!dbuser)
            {
                navigate("/")
            } 
            else{
              var  parsedUser=JSON.parse(dbuser)
                var userDetails=await axios.get(`http://localhost:4300/users/getuser/${parsedUser.id}`)
                console.log(userDetails.data)
                setUser(userDetails.data)
            }
       }
            fetchData()   
    },[])
    if(!user) return null;
    
    return (<>
    <h1>Hello, {user.username}</h1>
    <nav className="navbar navbar-expand-md bg-primary navbar-dark">
        <ul className="navbar-nav">
            <li className="nav-item">
                <Link className="nav-link" to="/user/home">Home</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/user/product">Products</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/user/addproducts">AddProducts</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link">Orders</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link">Logout</Link>
            </li>
        </ul>
    </nav>
    <div className="container">
        <Outlet/>
    </div>
    </>)
}

export default Dashboard;