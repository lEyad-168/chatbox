import React, { useEffect, useState } from 'react';
import NavBar from '../components/HomeComponents/NavBar';
import Service from './Service';
import LoadingPage from './LoadingPage';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkIfLoggedIn = async () => {
      const cookie = localStorage.getItem('jwt');
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/v1/users/protect`, {
        method: 'post',
        headers: {
          'Content-type': 'application/json',
          'Authorization': `Bearer ${cookie}`
        }
      });

      const data = await response.json();
      if (data.status === 'success') {
        navigate('/app/message', { replace: true });
      } else {
        setIsLoading(false);
      }
    };
    checkIfLoggedIn();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50">
      {isLoading && <LoadingPage />}
      {!isLoading && (
        <>
          <NavBar />
          <Service />
        </>
      )}
    </div>
  );
}
