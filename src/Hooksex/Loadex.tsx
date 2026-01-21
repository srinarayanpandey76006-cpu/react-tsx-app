import React,{useState} from "react";
import Hooksex5 from "./Hooksex5";


const Loadex=()=>{
    const [load,setLoad]=useState<boolean>(false);

    return(
        <>
        <input type="button" value={load?"HIDE":"SHOW"} onClick={()=>{setLoad(!load)}} />
        {
            (load)?<Hooksex5/>:null
        }
        
        </>
    )
}



export default Loadex;