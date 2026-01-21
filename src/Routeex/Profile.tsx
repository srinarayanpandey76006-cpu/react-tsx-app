import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Profile=()=>{
  const {name,email,dept}=useParams()
  const nav=useNavigate()

  const updt=()=>{
     nav(`/edituser/${name}/${email}/${dept}`)
  }

    return(
        <>
         Name:{name}
         <br></br>
         Email:{email}
         <br></br>
        Dept:{dept} 
        <br></br>
        <button onClick={updt}>Update</button>
        </>
    )
}




export default Profile;