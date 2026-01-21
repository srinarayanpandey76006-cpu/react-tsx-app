import React,{useState,useRef} from "react";

interface Udata2
{
    fnm:string,
    lnm:string,
    age:number
}

const Fetchex2=()=>{
    const[info,setInfo]=useState<Udata2>({fnm:'',lnm:'',age:0});
    const ref1=useRef<HTMLHeadingElement>(null);

    const valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target;
        setInfo({...info,[name]:value});
    }

    // https://dummyjson.com/users/add
    // firstName: 'Muhammad',
    // lastName: 'Ovi',
    // age: 250,

    const adduser=()=>{
        fetch('https://dummyjson.com/users/add',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({firstName:info.fnm,lastName:info.lnm,
                age:info.age
            })
        }).then(
            (res)=>{
                if(res.status>=400){
                    throw new Error("Api error found");
                }
                return res.json();
            }
        ).then(
            (data)=>{
                console.log(data);
                ref1.current!.innerHTML=`insert done success`
            }
        ).catch(
            (err)=>{
                console.log(err);
                ref1.current!.innerHTML=`insert failed`
            }
        )
    }

    return(
        <>
          Enter FirstName : 
          <input type="text" name="fnm" onChange={valupd}/> 
          <br></br>
          Enter LastName : 
          <input type="text" name="lnm" onChange={valupd}/> 
          <br></br>
          Enter Age : 
          <input type="number" name="age" onChange={valupd}/> 
          <br></br> 
          <button onClick={adduser}>INSERT</button> 
          <br></br>
          <h3 ref={ref1}></h3>
        </>
    )
}



export default Fetchex2;
