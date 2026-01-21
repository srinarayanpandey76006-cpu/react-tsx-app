import React,{useRef,useLayoutEffect} from "react";

const Refhooks=()=>{
    const ref1=useRef<HTMLInputElement>(null);
    const ref2=useRef<HTMLHeadingElement>(null);

    const chkinfo=()=>{
        const v=ref1.current!.value;
        alert("Input value is:"+v);
        ref2.current!.innerText="Thank you have a nice day..."
    }

    useLayoutEffect(()=>{
       alert("welcome my component is loading now...!");
    },[])

    return(
        <>
         Type Here:
         <input type="text" ref={ref1} />
         <br></br>
         <h3 ref={ref2}>welcome to ref concept</h3>
         <br></br>
         <button onClick={chkinfo}>CHECK</button>
        </>
    )
}





export default Refhooks;