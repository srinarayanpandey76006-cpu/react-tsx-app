import React,{useState,useEffect} from "react";

import axios from "axios";

const Apiex5=()=>{
    const[info,setInfo]=useState<any[]>([]);
    const[load,setLoad]=useState<boolean>(false);

    useEffect(()=>{
      setTimeout(()=>{
            axios.get("https://dummyjson.com/users").then(
                (res)=>{
                    setInfo(res.data.users);
                    setLoad(true);
                }
            ).catch(
                (err)=>{console.log(err);}
            )
      },5000)
    },[])

    return(
        <>
        {
            load?<table width="40%" bgcolor="lightgreen" border={1}>
                <tr>
                    <th>Id</th>
                    <th>Image</th>
                    <th>Email</th>
                    <th>City</th>
                    <th>State</th>
                </tr>
                {
                    info.slice(0,10).map((v,i)=>{
                        return <tr key={i}>
                            <td>{v?.id}</td>
                            <td><img src={v?.image} width="30%" height="30%" alt="sorry"/></td>
                            <td>{v?.email}</td>
                            <td>{v?.address?.city}</td>
                            <td>{v?.address?.state}</td>
                        </tr>
                    })
                }
            </table>:<h3>loading...wait..!</h3>
        }
        
        </>
    )

}
export default Apiex5