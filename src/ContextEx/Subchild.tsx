import React,{useContext} from "react";
import testContext from "./Create";

const Subchild=()=>{
    const {msg}=useContext(testContext);

    return(
        <>
          <h3>Subchild component</h3>
          <h3>{msg}</h3>
        </>
    )
}



export default Subchild;