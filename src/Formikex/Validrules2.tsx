import * as Yup from 'yup';

const Validrules2=Yup.object().shape({
    nm:Yup.string().required('name is required').max(8,'max 8 characters allowed').min(3,'min 3 characters allowed').lowercase('uppercase not allowed').strict(),
    age:Yup.number().required('age is required').positive('age cannot be positive').min(10,'min age should be 10').max(18,'max age should be 18'),
    em:Yup.string().required('email is required').email('email is invalid')
})



export default Validrules2;