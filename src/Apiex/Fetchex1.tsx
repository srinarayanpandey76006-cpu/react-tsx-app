import React,{useState,useEffect} from "react";

const Fetchex1=()=>{
  const [info,setInfo]=useState<any>("");
    useEffect(()=>{
         setTimeout(() => {
            fetch('https://jsonplaceholder.typicode.com/posts/1').then(
                (res)=>{
                    if(res.status>=400){
                        throw new Error("Api error found");
                    }
                    return res.json();
                }
            ).then(
                (data)=>{
                    console.log(data);
                    setInfo(data);
                }
            ).catch(
                (err)=>{
                    console.log(err);
                }
            )
         }, 5000);
    },[])

    return(
        <>
        {
            info?<ul>
                
                    <li>{info.userId}</li>
                    <li>{info.id}</li>
                    <li>{info.title}</li>
                    <li>{info.body}</li>
                
            </ul>:<h3>loading...</h3>
        }
        
        </>
    )

}
export default Fetchex1