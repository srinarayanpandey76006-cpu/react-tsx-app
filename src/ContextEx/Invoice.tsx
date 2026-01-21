import React,{useContext} from "react";
import testContext from "./Create";


const Invoice=()=>{
    const {itminfo}=useContext(testContext);

    return(
        <>
        <ol>
            {
                itminfo.map((v,i)=>{
                    return <li>Itemname:{v.itmnm} Itemprice:{v.itmprc} Total:{v.total}</li>
                })
            }
        </ol>
        
        </>
    )

}






export default Invoice;