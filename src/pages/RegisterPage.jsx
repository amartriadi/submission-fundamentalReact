import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RegisterInput from '../components/RegisterInput';

 
function RegisterPage() {

 return (
   <section className='register-page'>
     <h2>Gak perlu serius-serius ya isinya ...</h2>
     <RegisterInput  />
     <p>Kembali ke <Link to="/login">Masuk</Link></p>
   </section>
  )
}
 
export default RegisterPage;