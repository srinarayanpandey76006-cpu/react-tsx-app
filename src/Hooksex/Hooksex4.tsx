import React,{useState} from "react";
interface Info{
    nm:string,
    phy:number,
    chem:number,
    bio:number,
    stud:{
        nm:string,
    phy:number,
    chem:number,
    bio:number
    }[]
}
const Hooksex4=()=>{
    const [data,setData]=useState<Info>({nm:"",phy:0,chem:0,bio:0,stud:[]})

    const valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
         const {name,value}=e.target;
         setData({...data,[name]:value})
    }
    const disp=()=>{
      const newStudent = { nm: data.nm, phy: data.phy, chem: data.chem, bio: data.bio };

       setData({
        ...data,
          stud: [...data.stud, newStudent], 
         });
    }

    return(
        <>
          Name:
          <input type="text" name="nm" onChange={valupd} />
          <br></br>
          Phy:
          <input type="text" name="phy" onChange={valupd}/>
          <br></br>
          Chem:
          <input type="text" name="chem" onChange={valupd}/>
          <br></br>
         Bio:
         <input type="text" name="bio" onChange={valupd}/>
         <br></br>
         <button onClick={disp}>Result</button>
         <br></br>
         <h3>Student Results</h3>
      <ol>
        {data.stud.map((s, i) => (
          <li key={i}>
            {s.nm} - Total: {Number(s.phy) + Number(s.chem) + Number(s.bio)}
          </li>
        ))}
      </ol>

        </>
    )
}



export default Hooksex4;