import React, { useState, useEffect } from 'react';
import { Link, useSubmit  } from 'react-router-dom';
import { validate } from 'react-email-validator';
import { toast } from "react-toastify";

import { Button, Paper, Typography, IconButton } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Visibility from '@mui/icons-material/Visibility';
import CancelIcon from '@mui/icons-material/Cancel';
import Box from '@mui/material/Box';

import Input from '../LoginComponents/Input';
import Square from '../LoginComponents/Square';
import logo from '../../assets/images/logo.png';

const PasswordRequirements = ( { password } ) => {
  const specialCharacterRegex = /[!@#$%^&*(),.?":{}|<>]/;
  const numberRegex = /[0-9]/;
  const uppercaseRegex = /[A-Z]/;

  const boxStyle = {
    border: '1px solid #ccc',
    padding: '8px',
    borderRadius: '4px',
    marginTop: '8px',
    backgroundColor: '#f9f9f9'
  };

  return (
    <div style={ boxStyle }>
      <ul>
        <li style={{ color: password.length >= 8 ? 'green' : 'red' }}>
          {password.length >= 8 ? <CheckCircleIcon /> : <CancelIcon />} 8 Or more characters
        </li>
        <li style={{ color: numberRegex.test(password) ? 'green' : 'red' }}>
          {numberRegex.test(password) ? <CheckCircleIcon /> : <CancelIcon />} At least one number
        </li>
        <li style={{ color: uppercaseRegex.test(password) ? 'green' : 'red' }}>
          {uppercaseRegex.test(password) ? <CheckCircleIcon /> : <CancelIcon />} At least one uppercase letter
        </li>
        <li style={{ color: specialCharacterRegex.test(password) ? 'green' : 'red' }}>
          {specialCharacterRegex.test(password) ? <CheckCircleIcon /> : <CancelIcon />} At least one special character
        </li>
      </ul>
    </div>
  );
};

export default function Main( ) {
  const submit = useSubmit( );
  const [ SignUpData, setSignUpData ] = useState( {name:'',email:'',universityId:'',password:''} );
  const [ showPasswordRequirements, setShowPasswordRequirements ] = useState( false );
  const [ showPassword, setShowPassword ] = useState( false );
  const [ submitting, setSubmitting ] = useState( false );

  // Update the enterted password
  useEffect( ( ) => { }, [ SignUpData.password ] );

  function sendData( e ) {
    setSubmitting( true) ;
    setTimeout( ( ) => { setSubmitting( false ) }, 5000 );
    e.preventDefault( );
     // Show password requirements
    setShowPasswordRequirements( true );

    // Check if all filed were insterted
    if ( !SignUpData.email || !SignUpData.password || !SignUpData.universityId ) {
      return toast.error("Please fill all required the fields ", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored"
      });
    }
    // Check Email filed
    if (!validate(SignUpData.email)) {
      return toast.error("Please enter valid email", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored"
      });
    }
    // Check University filed
    if (SignUpData.universityId.length  > 0 && SignUpData.universityId.length  < 7) {
      return toast.error("Invalid University ID", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored"
      });
    }
    // Check Password filed
    if (SignUpData.password.length > 0 && SignUpData.password.length < 8) {
      return toast.error("Invalid password", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored"
      });
    }

    const specialCharacterRegex = /[!@#$%^&*(),.?":{}|<>]/;
    const numberRegex = /[0-9]/;
    const uppercaseRegex = /[A-Z]/;

    if ( !numberRegex.test( SignUpData.password ) ) {
      return toast.error("Invalid password", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored"
      });
    }

    if (!uppercaseRegex.test(SignUpData.password)) {
      return toast.error("Invalid password", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored"
      });
    }
    
    if (!specialCharacterRegex.test(SignUpData.password)) {
      return toast.error("Invalid password", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored"
      });
    } else {
      submit( SignUpData, { method: 'post' } );
    }
  }

  const handleClickShowPassword = ( ) => setShowPassword( !showPassword );
  const handleMouseDownPassword = ( event ) => event.preventDefault( );

  return (
    <div className='flex flex-col items-center h-[100vh] w-[100vw] relative overflow-hidden px-1'>
      <Square></Square>
      <Square isRight={true}></Square>
      <Paper className='z-20 w-full max-w-[370px] p-[2rem] my-auto' elevation={3} square={false} >
        <div className='font-Poppins text-3xl font-extrabold flex items-center flex-col'>
          <img className='justify-center' src={logo} alt="Logo" ></img>
          <Typography variant='h5'>Sign Up</Typography>
        </div>
        <form className='mt-6 relative'>
          <Input onSetData={ setSignUpData } name='name' text='Name' placeholder='Enter your name' type='text'></Input>
          <Input onSetData={ setSignUpData } name='email' text="Email" placeholder="Enter Email Address" type='text'></Input>
          <Input onSetData={ setSignUpData } name='universityId' text="University ID" placeholder="Enter University ID" type='text'></Input>
          <div className='relative'>
            <div className='relative'>
              <Input onSetData={ setSignUpData } name='password' text='Password' type={showPassword ? 'text' : 'password'}  placeholder='Password'/>
              <IconButton aria-label='toggle password visibility' onClick={ handleClickShowPassword } onMouseDown={ handleMouseDownPassword } edge='end' style={{ position: 'absolute', right: '10px', top: '71%', transform: 'translateY(-50%)' }}>{ showPassword ? <VisibilityOff /> : <Visibility /> } </IconButton>
            </div>
            { showPasswordRequirements && <PasswordRequirements password={ SignUpData.password } /> }
          </div>
          <div className='flex flex-row justify-center mt-8'>
            <Button sx={{ padding: ".5rem 4rem" }} onClick={sendData} disabled={submitting} variant="contained">
              { !submitting && <div>SIGN UP</div> }
              { submitting && 
                <Box sx={{ display: 'flex' }}>
                  <CircularProgress size={25} style={{ color: '#FFFFFF' }} />
                </Box>
              }
            </Button>
          </div>
          <br/>
          <Typography className='text-center py-3'>Already have an account? <Link className='text-blue-600' to="/login">LogIn</Link></Typography>
        </form>
      </Paper>
    </div>
  )
}