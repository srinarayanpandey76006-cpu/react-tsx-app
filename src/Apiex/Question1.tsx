import React,{useState} from "react";

interface Test{
    nm:string,
    dp:string,
    Maths:string[],
    Comp:string[],
    Phys:string[],
    Bio:string[]
}

const Question1=()=>{
     const [data,setData]=useState<Test>({
        nm:'',
        dp:'',
        Maths:[],
        Comp:[],
        Phys:[],
        Bio:[]
     });

     const valupd=(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{
        const {name, value}=e.target;
        setData({...data, [name]:value});
     }

     const listing=()=>{
        if(data.dp==="maths"){
            setData({...data, Maths:[...data.Maths, data.nm], nm:""});
        }
        else if(data.dp==="comp"){
            setData({...data, Comp:[...data.Comp, data.nm], nm:""});
        }
        else if(data.dp==="phys"){
            setData({...data, Phys:[...data.Phys, data.nm], nm:""});
        }
        else if(data.dp==="bio"){
            setData({...data, Bio:[...data.Bio, data.nm], nm:""});
        }
     }

     return(
        <>
          Enter Candidate name:
          <input type="text" name="nm" onChange={valupd} value={data.nm}/>
          <br />

          Enter Dept:
          <select name="dp" onChange={valupd} value={data.dp}>
            <option value="">Choose dept</option>
            <option value="maths">maths</option>
            <option value="comp">comp</option>
            <option value="phys">phys</option>
            <option value="bio">bio</option>
          </select>

          <br />
          <button onClick={listing}>List</button>

          <ol>
            <li>Maths: {data.Maths.join(", ")}</li>
            <li>Comp: {data.Comp.join(", ")}</li>
            <li>Phys: {data.Phys.join(", ")}</li>
            <li>Bio: {data.Bio.join(", ")}</li>
          </ol>
        </>
     )
}

export default Question1;
