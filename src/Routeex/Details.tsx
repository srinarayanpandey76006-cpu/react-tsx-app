import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
interface Test{
    nm:string,
    em:string,
    dp:string
}
const Details=()=>{
    const [info,setInfo]=useState<Test>({nm:'',em:'',dp:''})

    const valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target;
        setInfo({...info,[name]:value})
    }
    const nav=useNavigate()
    const register=()=>{
       nav(`/profile/${info.nm}/${info.em}/${info.dp}`)
    }

    return(
        <>
          Name:
          <input type="text" name="nm" onChange={valupd} />
          <br></br>
          Email:
          <input type="text" name="em" onChange={valupd} />
          <br></br>
          Dept:
          <input type="text" name="dp" onChange={valupd}/>
          <br></br>
          <button onClick={register}>Register</button>
        </>
    )

}





export default Details;