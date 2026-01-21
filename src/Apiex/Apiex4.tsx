import React,{useState,useEffect} from "react";
import axios from "axios";

const Apiex4=()=>{
    const [info,setInfo]=useState<any[]>([]);
    const [load,setLoad]=useState<boolean>(false);

    useEffect(()=>{
        setTimeout(()=>{
            axios.get("https://jsonplaceholder.typicode.com/users").then(
                (res)=>{
                    setInfo(res.data);setLoad(true);
                }
            ).catch(
                (err)=>{
                    console.log(err);
                }
            )

        },5000)

    },[])

    return(
        <>
        {
            load?<ol>
                {
                    info.map((v,i)=>{
                        return <li key={i}>Id:{v?.id} Name:{v?.name} Street:{v?.address?.street} City:{v?.address?.city} Lat:{v?.address?.geo?.lat} Lng:{v?.address?.geo?.lng} Company name:{v?.company?.name}</li>
                    })
                }
            </ol>:<h2>loading...plz..wait..!</h2>
        }
        
        </>
    )

}
export default Apiex4;


