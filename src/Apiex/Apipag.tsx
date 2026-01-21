import React,{useState,useEffect} from "react";
import axios from "axios";
import DataTable from "react-data-table-component";

const Apipag=()=>{
    const[info,setInfo]=useState<any[]>([]);

    useEffect(()=>{
        setTimeout(()=>{
            axios.get('  https://dummyjson.com/recipes ').then(
                (res)=>{
                    console.log(res.data.recipes);
                    setInfo(res.data.recipes);
                }
            ).catch(
                (err)=>{console.log(err);}
            )

        },5000)

    },[])

    const coldata:any=[
        {
            name:'Id',
            selector:(row:{id:number})=>{
                return row.id
            },
            width:'10%',
            sortable:true
        },
        {
            name:'Name',
            selector:(row:{name:string})=>{return row.name},
            width:'10%',
            sortable:true
        },
        {
            name:'Cuisine',
            selector:(row:{cuisine:string})=>{return row.cuisine},
            width:'10%',
            wrap:true
        },
        {
            name:'Cooking Time in mins',
            selector:(row:{cookTimeMinutes:number})=>{
                return row.cookTimeMinutes
            },
            width:'30%',
            wrap:true
        },
        {
          name: 'Image',
          selector:(row:{image:string})  => {
         return <img src={row.image} alt="img" width={60} height={60} />
        },
          width: '30%',
          wrap: true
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
export default Apipag;