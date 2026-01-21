import { useParams } from "react-router-dom";


const Getnmloc=()=>{
   const{usernm,userloc}=useParams();

   return(
    <>
     <h3>the details is:</h3>
     <h3>Name:{usernm} Loc:{userloc}</h3>
    
    </>
   )
}
export default Getnmloc;