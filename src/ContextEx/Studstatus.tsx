import statuscontext from "./Create2";
import { useContext } from "react";
const Studstatus=()=>{
      const {data}=useContext(statuscontext)
    return(
        <><ol>
           {
             data.map((v,i)=>{
                return <li>Name:{v.stdnm} Roll:{v.roll} Status:{v.status}</li>
             })
           }
           </ol>
        </>
    )
}


export default Studstatus;