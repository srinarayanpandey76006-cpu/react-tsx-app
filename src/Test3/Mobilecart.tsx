
interface Props{
    result:{id:number,name:string,price:number,qty:number}[]
}

const Mobilecart=(props:Props)=>{


    return(
        <>
        <ol>
        {
            (props.result.map((v,i)=>{
                return <li>Sl.No:{i} Name:{v.name} Qty:{v.qty} Total Price:{Number(v.price)*Number(v.qty)}</li>
            }))
        }
        </ol>
        
        </>
    )
}



export default Mobilecart;