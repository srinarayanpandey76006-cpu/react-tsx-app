import React,{useState} from "react";
import Disp from "./Disp";
interface User{
    nm:string,
    dp:string,
    info: {
        nm:string,
        dp:string
    }[]
}
const Userinfo=()=>{
    const [data,setData]=useState<User>({nm:'',dp:'',info:[]})

   const valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
      const {name,value}=e.target;
      setData({...data,[name]:value})
   }
  const addinfo=()=>{
      const v={nm:data.nm,dp:data.dp};
      setData({...data,info:[...data.info,v],nm:'',dp:''});
  }

    return(
        <>
          Enter Name:
          <input type="text" name="nm" value={data.nm} onChange={valupd} />
          <br></br>
          Enter Dept:
          <input type="text" name="dp" value={data.dp} onChange={valupd} />
          <br></br>
          <button onClick={addinfo}>Show</button>
          {
             (data.info.length>0)?<Disp result={data.info}/>:<h3>no info added yet...!</h3>
          }
        </>

    )
}



export default Userinfo;