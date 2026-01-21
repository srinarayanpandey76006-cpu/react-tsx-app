import { useFormik} from "formik";
import Validrules2 from "./Validrules2";

const Formvalid3=()=>{
    const formik=useFormik({
        initialValues:{nm:'',age:0,em:''},
        validationSchema:Validrules2,
        onSubmit:(data,action)=>{
            console.log(data);
            action.resetForm();
        }

    })

    return(
        <>
         <form onSubmit={formik.handleSubmit}>
          Enter name:
          <input type="text" name="nm" onChange={formik.handleChange} value={formik.values.nm} />
          <span style={{color:'red'}}>
            {
               (formik.touched.nm && formik.errors.nm)?formik.errors.nm:null
            }
          </span>
          <br></br>
          Enter age:
          <input type="number" name="age" onChange={formik.handleChange} value={formik.values.age}/>
          <span style={{color:'red'}}>
            {
               (formik.touched.age && formik.errors.age)?formik.errors.age:null
            }
          </span>
          <br></br>
          Enter email:
          <input type="text" name="em" onChange={formik.handleChange} value={formik.values.em}/>
          <span style={{color:'red'}}>
            {
               (formik.touched.em && formik.errors.em)?formik.errors.em:null
            }
          </span>
          <br></br>
          <input type="submit" value="submit" />
          <br></br>
          <input type="button" value="reset" onClick={formik.handleReset} />
          </form>
        </>
    )
}




export default Formvalid3;
