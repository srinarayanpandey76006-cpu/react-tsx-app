import React,{useState,useRef,useEffect} from "react";
interface Test{
    runs:number,
    balls:number,
    msg:string,
    match:string
}
const Cricketmatch=()=>{
    const [data,setData]=useState<Test>({runs:0,balls:0,msg:'',match:''})
    const ref4=useRef<HTMLHeadingElement>(null)
    const valupd=(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{
         const {name,value}=e.target;
         setData({...data,[name]:value})
    }
    useEffect(()=>{
        if(data.msg=="out"){
        setTimeout(()=>{
         ref4.current!.innerText=`Batsman is out with Runs scored:${data.runs} Balls faced:${data.balls}`
        },5000)
    }
    else{
        setTimeout(()=>{
         ref4.current!.innerText=` Runs scored:${data.runs} Balls faced:${data.balls}`
        },5000)
    }
    
    },[data])
    const disp=()=>{
          if(data.match=='wd'||data.match=='nb'){
             data.runs=data.runs+1
          }
          else if(data.match=='out'){
            data.msg="out"
          }
          else{
             data.runs=data.runs+Number(data.match);
             data.balls=data.balls+1
          }
          setData({...data,runs:data.runs,balls:data.balls,msg:data.msg})
    }

    return(
        <>
          <select name="match" onChange={valupd}>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="6">6</option>
              <option value="wd">wd</option>
              <option value="nb">nb</option>
              <option value="out">out</option>
          </select>
          <br></br>
          <button onClick={disp}>Display</button>
          <br></br>
          <h3 ref={ref4}>Runs scored:0 Balls faced:0</h3>
        </>

    )
}







export default Cricketmatch;