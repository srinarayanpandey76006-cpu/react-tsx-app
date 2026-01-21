import React,{useState,useRef} from "react";
import axios from "axios";

interface Idata{
    nm:string,
    pwd:string
}

const Apipost=()=>{
    const[info,setInfo]=useState<Idata>({nm:'',pwd:''});
    const ref1=useRef<HTMLHeadingElement>(null);

    const valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target;
        setInfo({...info,[name]:value});
    }

    const chkuser=()=>{
        axios.post('https://dummyjson.com/user/login ',{
            username:info.nm,
            password:info.pwd
        }).then(
            (res)=>{
                console.log(res.data);
                ref1.current!.innerHTML='Login is success';
            }
        ).catch(
            (err)=>{
                console.log(err);
                ref1.current!.innerHTML='Login failed';
            }
        )
    }

    return(
        <>
        <h3>Login Here:</h3>
        Username:
        <input type="text" name="nm" onChange={valupd}
        value={info.nm} />
        <br></br>
        Password:
        <input type="password" name="pwd" onChange={valupd}
        value={info.pwd} />
        <br></br>
        <button onClick={chkuser}>Login</button>
        <br></br>
        <h3 ref={ref1}></h3>

        {/* https://dummyjson.com/user/login 
  
  username: 'emilys',
  password: 'emilyspass', */}
        
        </>
    )
}
export default Apipost;