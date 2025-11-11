import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import './Login.css'

function Login() {
  var nav = useNavigate()
  var [email, setEmail] = useState("")
  var [password, setPassword] = useState("")
  var [data, setData] = useState([])

  console.log(email)
  console.log(password)

  async function getAllData() {
    var result = await fetch("https://690c771ca6d92d83e84ddc47.mockapi.io/users")
    var response = await result.json()
    setData(response)
  }

  useEffect(() => {
    getAllData()
  }, [])

  
  function handleLogin() {
    var userExists = data.find(item => item.myEmail == email && item.myPassword ===password)
    if (userExists) {
      toast.success("Login successful!", {
        position: "top-center",
        autoClose: 2000
      })
      setTimeout(() => nav("/Home"), 2000)
    } else {
      toast.error("Invalid credentials. Please try again.", {
        position: "top-center",
        autoClose: 3000
      })
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <h1>Welcome Back</h1>
        <p className="login-subtitle">Please login to continue</p>

        <label>Email</label>
        <input 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          type="email" 
          placeholder="Enter your email" 
        />

        <label>Password</label>
        <input 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          type="password" 
          placeholder="Enter your password" 
        />

        <button onClick={handleLogin}>Login</button>

        <p className="signup-text">Don't have an account? <a href="/signup">Sign up</a></p>
      </div>
      <ToastContainer />
    </div>
  )
}

export default Login