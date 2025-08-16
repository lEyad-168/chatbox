import React from 'react';
import { redirect } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

import Main from '../components/LoginComponents/Main';
import 'react-toastify/dist/ReactToastify.css';


const notify = (message) => {
  return toast.error(message, {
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


export default function Login() {
  return (
    <>
      <ToastContainer position="top-center" autoClose={5000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="colored" />
      <Main></Main>
    </>
  )
}

export  async function action({request})
{

  const data=await request.formData();
  const authdata={
    email:data.get('email'),
    password:data.get('password'),
    pic:data.get('pic')
  }

  const isGoogleAuth=data.get('name');
  if(isGoogleAuth){
    const response=await fetch(`${process.env.REACT_APP_API_URL}/api/v1/users/login`,{
      method:request.method,
      headers:{
        'Content-type':'application/json'
      },
      body:JSON.stringify(authdata)
    })
  
    const responseData=await response.json();
  
    if(responseData.status!=='fail')
    {
      localStorage.setItem('jwt',responseData.token);
      return redirect('/app/message')
    }

    const authData2={...authdata,name:isGoogleAuth}
    const response2=await fetch(`${process.env.REACT_APP_API_URL}/api/v1/users/signup`,{
      method:request.method,
      headers:{
        'Content-type':'application/json'
      },
      body:JSON.stringify(authData2)
    });

    const responseData2=await response2.json();

  if(responseData2.status==='fail')
  {
    notify('Something went wrong')
    return null;
  }
  localStorage.setItem('jwt',responseData2.token);
  return redirect('/app/message');


  }


  const response=await fetch(`${process.env.REACT_APP_API_URL}/api/v1/users/login`,{
    method:request.method,
    headers:{
      'Content-type':'application/json'
    },
    body:JSON.stringify(authdata)
  })

  const responseData=await response.json();

  if(responseData.status==='fail')
  {
    notify('Something went wrong');
    return null;
  }

  localStorage.setItem('jwt',responseData.token);
  return redirect('/app/message')


} 