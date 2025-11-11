import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Signup from './Signup';
import Login from './Login';
import Home from './Home';



function App() {
  return (
    <BrowserRouter>
    <ToastContainer/>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <Routes>
          <Route path="/" element={<Signup/>} />
          <Route path="/Login" element={<Login/>} />
          <Route path='/Home' element={<Home/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;