interface Props{
    result:{nm:string,dp:string}[]
}
const Disp=(props:Props)=>{
    return(
        <>
          <ol>
            {
                props.result.map((v,i)=>{
                    return <li key={i}>Name:{v.nm}-Dept:{v.dp}</li>
                })
            }

          </ol>
        
        </>
    )
}




export default Disp;