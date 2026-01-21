import React from "react";
import { useNavigate,Outlet,Link } from "react-router-dom";

const Dashboard=()=>{
    const nav=useNavigate()
    const leave=()=>{
      nav("/login")
    }

    return(
        <>
         <h3>welcome to my dashboard</h3>
         <button onClick={leave}>Signout</button>
         <ul className="nav nav-tabs">
            <li className="nav-item">
                <Link className="nav-link" to="/dashboard/contact">ContactUs</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/dashboard/product">Product</Link>
            </li>
         </ul>
         <br></br>
         <div className="mt-3 mb-3 bg-warning text-danger border">
             <Outlet/>
         </div>
        </>
    )
}




export default Dashboard;
