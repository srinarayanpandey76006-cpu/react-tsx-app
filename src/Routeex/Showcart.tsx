
import { useParams } from "react-router-dom";
const Showcart=()=>{
    const {itemname,itemprice,itemdesc,quantity}=useParams();
    return(
        <>
         <ul>
            <li>Name:{itemname}</li>
            <li>Desc:{itemdesc}</li>
            <li>total price:{Number(itemprice)*Number(quantity)}</li>
         </ul>
        </>
    )
}




export default Showcart;