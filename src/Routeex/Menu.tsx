import React,{useState} from "react";
import { Link,NavLink } from "react-router-dom";

export interface User{
    id:number,
    nm:string,
    age:number,
    loc:string,
    dept:string
}

const Menu=()=>{
    const[info,setInfo]=useState<User>({id:25,nm:'ujjawal',age:23,loc:'kolkata',dept:'computer'})

    const [empinfo,setEmpinfo]=useState<User[]>([
        {id:26,nm:'sourav',age:27,loc:'kolkata',dept:'it'},
        {id:27,nm:'vivek',age:28,loc:'howrah',dept:'cse'},
        {id:28,nm:'rahul',age:29,loc:'patna',dept:'ece'},
        {id:29,nm:'sivek',age:30,loc:'sealdah',dept:'tc'}
    ])
   return(
    <>
      <div className="container">
        <nav className="navbar navbar-expand-md bg-dark navbar-dark">
            <ul className="navbar-nav">
                {/* <li className="nav-item">
                    <Link to="/test1" className="nav-link">usecase1</Link>
                </li> */}
                <li className="nav-item">
                    <Link to="/test2" className="nav-link">usecase2</Link>
                </li>
                <li className="nav-item">
                    <Link to={`/test3/${info.id}`} className="nav-link">usecase3</Link>
                </li>
                <li className="nav-item">
                    <Link to={`/show/${info.nm}/${info.loc}`} className="nav-link">usecase4</Link>
                </li>
                <li className="nav-item">
                    <Link to="/test4" state={{info}} className="nav-link">usecase5</Link>
                 </li>
                  <li >
                    <NavLink to="/test1" style={({isActive})=>({color:isActive?'green':'red',backgroundColor:isActive?'lightpink':'yellow',fontStyle:isActive?'italic':'normal',fontSize:isActive?'20px':'15px',padding:isActive?'10px':'5px'})}>usecase1</NavLink>
                </li>
                <li className="nav-item">
                    <Link to={`/getuser/${empinfo[2].id}`} className="nav-link" state={{empinfo}}>finduser</Link>
                </li>
                <li className="nav-item">
                    <Link to="/login" className="nav-link">Login here</Link>
                </li>
                <li className="nav-item">
                    <Link to="/items" className="nav-link">add items</Link>
                </li>
            </ul>
        </nav>
      </div>
    
    </>
   )
}
export default Menu