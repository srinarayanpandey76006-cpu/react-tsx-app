import { useLocation } from "react-router-dom";
import type {User} from "./Menu";

const Getdetails=()=>{
    const loc=useLocation();
    const {info}=loc.state as {info:User};

    return(
        <>
          <ul>
             <li>Id:{info.id}</li>
             <li>Name:{info.nm}</li>
             <li>Age:{info.age}</li>
             <li>Loc:{info.loc}</li>
             <li>Dept:{info.dept}</li>
          </ul>
        </>
    )
}






export default Getdetails;