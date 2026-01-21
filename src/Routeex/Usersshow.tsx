import React,{useState,useEffect} from "react";
import { Link } from "react-router-dom";
export interface Test{
    usrnm:string,
    dp:string,
    em:string,
    arr:{
        usrnm:string,
    dp:string,
    em:string
    }[]
}

const Usersshow=()=>{
     const [info,setInfo]=useState<Test>({usrnm:'',dp:'',em:'',arr:[]})
    
      useEffect(() => {
    const saved = localStorage.getItem("userdata");
    if (saved) {
      setInfo((prev) => ({ ...prev, arr: JSON.parse(saved) }));
    }
  }, []);
   useEffect(() => {
    localStorage.setItem("userdata", JSON.stringify(info.arr));
  }, [info.arr]);
     const valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
         const {name,value}=e.target;
         setInfo({...info,[name]:value})
     }

     const updt=()=>{
         const v={usrnm:info.usrnm,dp:info.dp,em:info.em}
         setInfo({...info,arr:[...info.arr,v],usrnm:'',dp:'',em:''})
     }

     return(
        <>
          Username:
          <input type="text" name="usrnm" value={info.usrnm} onChange={valupd} />
           <br></br>      
           Dept:
           <input type="text" name="dp" value={info.dp} onChange={valupd}/>  
           <br></br>
           Email:
           <input type="text" name="em" value={info.em} onChange={valupd}/>
           <br></br>
           <button onClick={updt}>Add</button>
           <br></br>
           {
           info.arr.length>0? <ol>
             {
               info.arr.map((v,i)=>{
                 return <li>Name:{v.usrnm} <Link 
  to="/test7" 
  state={{ info: v }} 
  className="nav-link"
>
  ViewLink
</Link></li>
               })
             }
           </ol>:"no inputs added"
        }
           

        </>
     )

}




export default Usersshow;