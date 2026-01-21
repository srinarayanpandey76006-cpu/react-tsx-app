import React,{useLayoutEffect,useEffect} from "react";


const Demo2=()=>{
   
   useLayoutEffect(()=>{
      alert("welcome my component is loading now...!")
   },[])

   useEffect(()=>{
      return(
         ()=>{
            alert("goodbye all...component is unloading now..!");
         }
      )

   },[])


    return(
        <>
           <h3>Demo2 Component</h3>
           <ol>
             <li>Java</li>
             <li>React</li>
             <li>Python</li>
             <li>C++</li>
           </ol>
        </>
    )
}



export default Demo2