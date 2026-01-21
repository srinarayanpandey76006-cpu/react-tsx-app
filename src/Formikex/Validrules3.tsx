import * as Yup from 'yup';

const Validrules3 = Yup.object().shape({
  nm:Yup.string().required("name is required").min(6,"min 6 characters needed").max(10,"max 10 characters allowed").lowercase("uppercase not allowed").strict(),
  em:Yup.string().required("email is required").email("email is invalid"),
  pw:Yup.string().required("passowrd is required").matches(/^[a-zA-Z0-9@]{10}$/,"pwd must contain uppercase lowercase digit and @"),
  ag:Yup.number().required("age is required").positive("age can not be negative").min(15,"age must be greater than 15").max(25,"age must be less than 25"),
  loc:Yup.string().required("Location is required"),
    gen:Yup.string().required("Gender is required") ,
    edu:Yup.array().min(1).of(Yup.string().required()).required(),
    job:Yup.array().min(1).of(Yup.string().required()).required()

})

export default Validrules3;