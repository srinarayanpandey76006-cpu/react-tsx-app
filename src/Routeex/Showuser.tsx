import React,{useRef,useEffect} from "react";
import { useParams,useLocation } from "react-router-dom";
import type {User} from "./Menu";

const Showuser=()=>{
    const {uid}=useParams();
    const loc=useLocation();
    const {empinfo}=loc.state as {empinfo:User[]};

    const ref1=useRef<HTMLHeadingElement>(null);

    useEffect(()=>{
        setTimeout(()=>{
          const result=empinfo.find((v)=>v.id==Number(uid));
          ref1.current!.innerText=`Name:${result?.nm} Age:${result?.age} loc:${result?.loc}`
        },5000)
    },[])

    return(
        <>
         <h3 ref={ref1}>plz wait for 5 secs</h3>
        </>
    )
}






export default Showuser