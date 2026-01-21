import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
interface Test{
     itmnm:string,
     itmdesc:string,
     itmprc:number,
     qty:number
}

const Items=()=>{
    const [info,setInfo]=useState<Test>({itmnm:'',itmdesc:'',itmprc:0,qty:0})

    const valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target;
        setInfo({...info,[name]:value})
    }
  const nav=useNavigate();
   const addcart = () => {
    nav(`/showcart/${info.itmnm}/${info.itmdesc}/${info.itmprc}/${info.qty}`);
};



    return(
        <>
         itemname:
         <input type="text" name="itmnm" onChange={valupd} />
         <br></br>
         item desc:
         <input type="text" name="itmdesc" onChange={valupd}/>
         <br></br>
         item price:
         <input type="number" name="itmprc" onChange={valupd}/>
         <br></br>
         qty:
         <input type="number" name="qty" onChange={valupd}/>
         <br></br>
         <button onClick={addcart}>Addcart</button>
        
        </>
    )

}





export default Items;