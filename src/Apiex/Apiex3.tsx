import React,{useEffect,useState} from "react";
import axios from "axios";


const Apiex3=()=>{
    const [data,setData]=useState<any>(null);
    useEffect(()=>{
       setTimeout(()=>{
          axios.get("https://jsonplaceholder.typicode.com/users/2").then(
            (res)=>{
               setData(res.data)
            }
          ).catch(
            (err)=>{
                console.error(err);
            }
          )

       },5000)
    },[])


    return(
        <>
         <ol>
            {
                data?<>
                <li>Id:{data.id}</li>
               <li>Username:{data.username}</li>
               <li>Email:{data.email}</li>
               <li>street:{data.address.street}</li>
               <li>city:{data.address.city}</li>
               <li>zipcode:{data.address.zipcode}</li>
               <li>lat:{data.address.geo.lat}</li>
               <li>lng:{data.address.geo.lng}</li>
               <li>company name:{data.company.name}</li>
                </>:<h3>loading wait for 5 seconds...</h3>
            }
        </ol>
        </>
    )

}




export default Apiex3;