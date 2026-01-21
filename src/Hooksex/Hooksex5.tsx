import React,{useEffect,useLayoutEffect,useRef, useState} from "react";
interface User
{
    nm:string,
    dp:string,
    age:number,
    loc:string
}
const Hooksex5=()=>{
    const [info,setInfo]=useState<User>({nm:'Avishek',dp:'developer',age:26,loc:'kolkata'});
    const ref3=useRef<HTMLHeadingElement>(null);

    useEffect(()=>{
       setTimeout(()=>{
        ref3.current!.innerText=`Name:${info.nm} | Designation:${info.dp} | Age:${info.age} | Location:${info.loc}`
       },5000)
    },[info])

    useEffect(()=>{
        return(
            ()=>{
                alert("Goodbye all...component is unloading now...!");
            }
        )
    },[])

    useLayoutEffect(()=>{
      alert("welcome my component is loading now...!");
    },[])

    const updtInfo=()=>{
        setInfo({nm:'Rahul',dp:'Designer',age:30,loc:'Mumbai'});
    }

    return(
        <>
          <h3 ref={ref3}>plz wait for 5 sec....loading...!</h3>
          <br></br>
          <button onClick={updtInfo}>Update</button>
        </>
    )
}






export default Hooksex5;