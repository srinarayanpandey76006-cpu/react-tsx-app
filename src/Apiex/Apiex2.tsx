import React,{useState} from "react";
import axios from "axios";

const Apiex2=()=>{
    const [data,setData]=useState<any>(null)

    const callapi2=()=>{
          axios.get('https://jsonplaceholder.typicode.com/users/2').then(
            (res)=>{
                setData(res.data)
            }
          ).catch((err)=>{
            console.log(err)
          })
    }

    return(
        <>
        <h3>api concept</h3>
        <button onClick={callapi2}>Api Calling</button>
        <br></br>
        <ol>
        {
            data &&(
                <>
            <li>Id:{data.id}</li>
            <li>Username:{data.username}</li>
            <li>Email:{data.email}</li>
            <li>street:{data.address.street}</li>
            <li>city:{data.address.city}</li>
            <li>zipcode:{data.address.zipcode}</li>
            <li>lat:{data.address.geo.lat}</li>
            <li>lng:{data.address.geo.lng}</li>
            <li>company name:{data.company.name}</li>
            </>
            )
                
            
        }
        </ol>
        
        </>
    )
}



export default Apiex2;