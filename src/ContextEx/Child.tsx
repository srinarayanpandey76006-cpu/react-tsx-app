import React,{useContext} from "react";
import Subchild from "./Subchild";
import testContext from "./Create";

const Child=()=>{
    const {data}=useContext(testContext);
    return(
        <>
          <h3>Child component</h3>
          <ol>
          {
             data.map((v,i)=>{
                return <li>Name:{v.nm} Age:{v.age} Loc:{v.loc}</li>
             })
          }

          </ol>
          <Subchild/>

        </>
    )
}


export default Child;