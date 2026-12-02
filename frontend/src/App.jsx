import {Routes, Route} from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import axios from 'axios';
import { Navigate } from 'react-router-dom';
import { API_URL } from './api';


axios.defaults.withCredentials = true;

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchUser = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/auth/me`);
      
      setUser(res.data);
    } catch (err) {
      console.error(err);
      
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  fetchUser();
}, []);

if (loading) {
  return <div>Loading...</div>;
}

  return (
    <>
    <Navbar user={user} setUser={setUser}/>
      <Routes>
        <Route path='/' element={<Home user={user}/>}/>
        <Route path='/login' element={user ? <Navigate to="/" replace /> : <Login setUser={setUser}/>}/>
        <Route path='/register' element={user ? <Navigate to="/" replace /> : <Register setUser={setUser}/>}/>
      </Routes>
    </>
  )
}

export default App
