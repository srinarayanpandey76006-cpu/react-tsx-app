import { useParams } from "react-router-dom";

const Getid=()=>{
    
    const {userid}=useParams();
    return(
        <>
          <h3>the details:</h3>
          <h3>Id is:{userid}</h3>
        </>
    )
}
export default Getid;