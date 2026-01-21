import React,{useState} from "react";
interface Info{
    nm:string,
    email:string,
    dp:string
}

const Hooksex3=()=>{
     const [data,setData]=useState<Info>({nm:"",
        email:"",dp:""
     });
     const valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
         const {name,value}=e.target;
         setData({...data,[name]:value})
    }

     return(
        <>
          Enter Name:
          <input type="text" name="nm" onChange={valupd} />
          <br></br>
          Enter Email:
          <input type="text" name="email" onChange={valupd}/>
          <br></br>
          Enter Dept:
          <input type="text" name="dp" onChange={valupd}/>
          <br></br>
          Name is:{data.nm}<br></br>
          Email is:{data.email}<br></br>
          Dept is:{data.dp}
        
        </>
     )
}






export default Hooksex3;