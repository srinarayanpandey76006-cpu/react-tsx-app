import React,{useState,useEffect} from "react";
import axios from "axios";
import DataTable from "react-data-table-component";

const Apitab=()=>{
    const[info,setInfo]=useState<any[]>([]);

    useEffect(()=>{
        setTimeout(()=>{
            axios.get('https://jsonplaceholder.typicode.com/posts').then(
                (res)=>{
                    console.log(res.data);
                    setInfo(res.data);
                }
            ).catch(
                (err)=>{console.log(err);}
            )

        },5000)

    },[])

    const coldata:any=[
        {
            name:'UserId',
            selector:(row:{userId:number})=>{
                return row.userId
            },
            width:'10%',
            sortable:true
        },
        {
            name:'PostId',
            selector:(row:{id:number})=>{return row.id},
            width:'10%',
            sortable:true
        },
        {
            name:'Title',
            selector:(row:{title:string})=>{return row.title},
            width:'30%',
            wrap:true
        },
        {
            name:'Body',
            selector:(row:{body:string})=>{
                return row.body
            },
            width:'30%',
            wrap:true
        }
    ]

    const showinfo=(e:any)=>{
        console.log(e.selectedRows)

    }

    return(
        <>
        <DataTable
           title="User Post Informations"
           data={info}
           columns={coldata}
           pagination
           dense
           highlightOnHover
           responsive
           paginationPerPage={5}
           selectableRows
           onSelectedRowsChange={showinfo}
        />
        </>
    )

}
export default Apitab;