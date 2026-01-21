import React,{useState} from "react";

interface Info{
    nm:string,
    age:number,
    loc:string,
    dp:string
}
const Hooksex2=()=>{
   const [data,setData]=useState<Info>({nm:"rahul",age:30,loc:"patna",dp:"computer"})

   const valupd=()=>{
         setData({
            ...data,loc:"delhi",
            dp:"mechanical"
         })
   }

   return(
     <>
       <ul>
         <li>Name:{data.nm}</li>
         <li>Age:{data.age}</li>
         <li>loc:{data.loc}</li>
         <li>Dept:{data.dp}</li>
       </ul>
       <br></br>
      <button onClick={valupd}>Update</button>
     </>
   )
}
export default Hooksex2;