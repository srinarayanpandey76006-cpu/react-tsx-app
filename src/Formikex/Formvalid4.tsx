
import { useFormik } from "formik";
import Validrules3 from "./Validrules3";
const Formvalid4=()=>{
    const formik=useFormik({
        initialValues:{nm:'',em:'',ag:0,pw:'',loc:'',gen:'',edu:[],job:[]},
        validationSchema:Validrules3,
        onSubmit:(data,action)=>{
            console.log(data);
            action.resetForm();
        }
    })

    return(
        <>
        <form onSubmit={formik.handleSubmit}>
            Enter Name:
            <input type="text" name="nm" onChange={formik.handleChange} value={formik.values.nm}/>
            <span style={{color:'red'}}>
                {
                    (formik.touched.nm && formik.errors.nm)?formik.errors.nm:null
                }
            </span>
            <br></br>
            Enter Password:
            <input type="password" name="pw" onChange={formik.handleChange} value={formik.values.pw} />
            <span style={{color:'red'}}>
                {
                    (formik.touched.pw && formik.errors.pw)?formik.errors.pw:null
                }
            </span>
            <br></br>
            Enter age:
            <input type="number" name="ag" onChange={formik.handleChange} value={formik.values.ag} />
            <span style={{color:'red'}}>
                {
                    (formik.touched.ag && formik.errors.ag)?formik.errors.ag:null
                }
            </span>
           <br></br>
           Enter Email:
           <input type="email" name="em" onChange={formik.handleChange} value={formik.values.em}/>
           <span style={{color:'red'}}>
            {
                (formik.touched.em && formik.errors.em)?formik.errors.em:null
            }
           </span>
           <br></br>
            SELECT LOCATION :
              <select name="loc" onChange={formik.handleChange} value={formik.values.loc}> 
                <option value="">select location</option> 
                <option value="shimla">shimla</option> 
                <option value="kolkata">kolkata</option> 
                <option value="howrah">howrah</option> 
                <option value="new jalpaiguri">njp</option> 
              </select>
              <span style={{color:'red'}}> 
              {formik.errors.loc&&formik.touched.loc?formik.errors.loc:null}
              </span>
              <br></br>
              SELECT GENDER :
              <input type="radio" name="gen" value="Male"     onChange={formik.handleChange} checked={formik.values.gen === "Male"}/>M  
              <input type="radio" name="gen" value="Female" onChange={formik.handleChange} checked={formik.values.gen === "Female"}/>F 
              <span style={{color:'red'}}> 
              {formik.errors.gen&&formik.touched.gen?formik.errors.gen:null}
              </span>
              <br></br>
              SELECT EDUCATION :
              <input type='checkbox' name='edu' value="graduate" onChange={formik.handleChange} checked={formik.values.edu.includes("graduate")}/>Graduate
              <input type='checkbox' name='edu' value="postgraduate" onChange={formik.handleChange} checked={formik.values.edu.includes("postgraduate")}/>Postgraduate
              <input type='checkbox' name='edu' value="mca" onChange={formik.handleChange} checked={formik.values.edu.includes("mca")} />MCA
              <input type='checkbox' name='edu' value="btech" onChange={formik.handleChange} checked={formik.values.edu.includes("btech")} />B.Tech
              <span style={{color:'red'}}>
              {formik.errors.edu&&formik.touched.edu?formik.errors.edu:null}
              </span>
              <br></br>
              SELECT JOB ROLE:
              <select name="job" onChange={formik.handleChange} multiple value={formik.values.job}>
                 <option value="faculty">faculty</option>
                 <option value="developer">developer</option>
                 <option value="doctor">doctor</option>
                 <option value="sales">sales</option>
              </select>
              <span style={{color:'red'}}>
              {formik.errors.job&&formik.touched.job?formik.errors.job:null}
              </span>
              <br></br>
           <input type="submit" value="REGISTER" />
           <input type="button" value="RESET" onClick={formik.handleReset} />
        </form>
        </>
    )

}
export default Formvalid4