import React,{useState,useEffect} from "react";
import testContext from "./Create";
import Child from "./Child";
interface Emp{
   nm:string,
   age:number,
   loc:string
}

const Parent=()=>{

    const[info,setInfo]=useState<string>("welcome to context api");
    const[empinfo,setEmpinfo]=useState<Emp[]>([
        {nm:'raj',age:28,loc:'pune'},
        {nm:'rahul',age:25,loc:'bangalore'},
        {nm:'seema',age:30,loc:'patna'}
    ])

    useEffect(()=>{
        setTimeout(()=>{
          setInfo("thank you for visiting my site");
          setEmpinfo([...empinfo,{nm:'avishek',age:25,loc:'sealdah'}]);
        },5000)
    },[])

    return(
        <>
          <h3>Parent Component</h3>
          <testContext.Provider value={{msg:info,data:empinfo}}>
             <Child/>
          </testContext.Provider>
        </>
    )
}


export default Parent;