import 'react-toastify/dist/ReactToastify.css';

import React from 'react'
import { redirect } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';

import Main from '../components/SignupComponents/Main'

const notify = (message) => {
  return toast.error( message, {
    position: "top-center",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "colored",
    });
};

export async function action( {request} ){
  const data = await request.formData();
  const authData = {
    name: data.get('name'),
    email: data.get('email'),
    universityId: data.get('universityId'),
    password: data.get('password')
  }

  const response = await fetch(`${process.env.REACT_APP_API_URL}/api/v1/users/signup`,{
    method: request.method,
    headers:{
      'Content-type':'application/json'
    },
    body: JSON.stringify( authData )
  });

  const responseData = await response.json();
  
  if( responseData.status === 'fail' ){
    notify('Something went wrong')
    return null;
  }

  localStorage.setItem( 'jwt', responseData.token );
  return redirect('/app/message');
}

export default function Signup( ) {
  return (
    <>
      <ToastContainer position="top-center" autoClose={5000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="colored"/>
      <Main></Main>
    </>
  )
}