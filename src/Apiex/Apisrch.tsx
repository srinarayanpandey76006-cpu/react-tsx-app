import React,{useRef,useState} from "react";
import axios from "axios";

const Apisrch=()=>{
    const [info,setInfo]=useState<any>();
    const ref1=useRef<HTMLInputElement>(null);
    const result=useRef<HTMLDivElement>(null);

   const srchuser=()=>{
      const uid=ref1.current!.value;
      axios.get(`https://dummyjson.com/users/${uid}`).then(
        (res)=>{
            setInfo(res.data);
            result.current!.innerHTML=`<h3>
              
                  Id:${res?.data?.id} 
                  Name:${res?.data?.firstName} 
                  Email:${res?.data?.email}  
              
           </h3> `
        }
      ).catch(
        (err)=>{
            console.log(err);
            result.current!.innerHTML=`<h3>user not found</h3>`
        }
      )

    }


    return(
        <>
         Enter Userid:
         <input type="number" ref={ref1}/>
         <br></br>
         <button onClick={srchuser}>Search</button>
         <br></br>
         <div ref={result}></div>
        </>
    )
}
export default Apisrch;