import React, { useState } from "react";
import statuscontext from "./Create2";
import Studstatus from "./Studstatus";
interface Test{
    stdnm:string,
    roll:number,
    status:string,
    arr:{
        stdnm:string,
    roll:number,
    status:string
    }[]
}

const Attendance=()=>{
    const[info,setInfo]=useState<Test>({stdnm:'',roll:0,status:'',arr:[]})

    const valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
         const {name,value}=e.target;
         setInfo({...info,[name]:value});
    }
    const updt=()=>{
        let v={stdnm:info.stdnm,roll:info.roll,status:info.status}
        setInfo({...info,arr:[...info.arr,v],stdnm:'',roll:0,status:''})
    }

    return(
        <>
           Student Name:
           <input type="text" name="stdnm" onChange={valupd} value={info.stdnm}/>
           <br></br>
           Roll:
           <input type="number" name="roll" onChange={valupd} value={info.roll}/>
           <br></br>
           Status:
           <input type="radio" name="status" onChange={valupd} value="present" />Present
           <input type="radio" name="status" onChange={valupd} value="absent" />Absent
           <input type="radio" name="status" onChange={valupd} value="late" />Late
           <br></br>
          <button onClick={updt}>Submit</button>
          <br></br>
          <statuscontext.Provider value={{data:info.arr}}>
              <Studstatus/>
          </statuscontext.Provider>
        </>
    )
}


export default Attendance;