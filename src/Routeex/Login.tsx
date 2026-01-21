import React,{useState,useRef} from "react";

import { useNavigate } from "react-router-dom";

interface User{
    em:string,
    pwd:string
}


const Login=()=>{
    const [info,setInfo]=useState<User>({em:'',pwd:''})
    const ref1=useRef<HTMLHeadingElement>(null);

    const nav=useNavigate();

    const valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setInfo({...info,[e.target.name]:e.target.value})
    }

    const checkuser=()=>{
        if(info.em=="sk123@gmail.com" && info.pwd=="ejob1234")
        {
            nav("/dashboard");
        }
        else{
          ref1.current!.innerHTML="invalid credential"
        }
    }



    return(
        <>
          <h3>Login here:</h3>
          Email:
          <input type="email" name="em" onChange={valupd} value={info.em} />
          <br></br>
          Password:
          <input type="password" name="pwd" onChange={valupd} value={info.pwd} />
          <br></br>
          <button onClick={checkuser}>Login</button>
          <br></br>
          <h3 ref={ref1}></h3>
        
        </>
    )
}





export default Login;