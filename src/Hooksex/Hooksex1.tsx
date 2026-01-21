import React,{useState} from "react";

const Hooksex1=()=>{
      const [nm,setNm]=useState<string>("sourav");
      const [loc,setLoc]=useState<string>("kolkata");
      const [age,setAge]=useState<number>(30);
    
      const valupd=()=>{
         setNm("Ujjawal Pandey");
         setLoc("Kolkata");
         setAge(35);
      }

      return(
        <>
          <ul>
             <li>Name:{nm}</li>
             <li>Loc:{loc}</li>
             <li>Age:{age}</li>
          </ul>
          <br></br>
          <button onClick={valupd}>Update</button>
        </>
      )
}
export default Hooksex1;