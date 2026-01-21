import React,{useState} from "react";
import testContext from "./Create";
import Invoice from "./Invoice";

interface Test{
    itmnm:string,
    itmprc:number,
    itmqty:number,
    total:number,
    arr:{
         itmnm:string,
         itmprc:number,
         total:number
    }[]
}
const Itemdata=()=>{
   const [itm,setItm]=useState<Test>({itmnm:'',itmprc:0,itmqty:0,total:0,arr:[]})
  
   const valup=(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{
      const {name,value}=e.target;
      setItm({...itm,[name]:value})
   }

   const addcart=()=>{
      const totalprice=itm.itmprc*itm.itmqty;
      const newarr={itmnm:itm.itmnm,itmprc:itm.itmprc,total:totalprice}
      setItm({...itm,arr:[...itm.arr,newarr],itmnm:'',itmprc:0,itmqty:0})
   }

   return(
        <>
          Enter itemname:
          <input type="text" name="itmnm" value={itm.itmnm} onChange={valup} />
          <br></br>
          Enter itemprice:
          <input type="number" name="itmprc" value={itm.itmprc} onChange={valup}/>
          <br></br>
          Select qty:
          <select name="itmqty" onChange={valup} value={itm.itmqty}>
             <option value="1">1</option>
             <option value="2">2</option>
             <option value="3">3</option>
             <option value="4">4</option>
             <option value="5">5</option>
          </select>
          <br></br>
          <button onClick={addcart}>Add Cart</button>
          <br></br>
          <testContext.Provider value={{itminfo:itm.arr}}>
               <Invoice/>
          </testContext.Provider>
        
        </>
   )

}







export default Itemdata;