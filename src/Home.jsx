import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

function Home() {
  var navigate = useNavigate()

  function handleLogout() {
    navigate("/Login")
  }

  return (
    <div className="home-page">
     
      <nav className="navbar">
        <h2 className="logo" >Welcome to App</h2>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      
      <div className="home-container">
        <h1>Welcome Back </h1>
        <p>You’re successfully logged in! Explore your dashboard below.</p>
      </div>

     
      <div className="features">
        <div className="card">
          <h3>👤 Profile</h3>
          <p>View and update your personal details anytime.</p>
        </div>

        <div className="card">
          <h3>⚙️ Settings</h3>
          <p>Customize your account preferences and theme.</p>
        </div>

        <div className="card">
          <h3>📧 Messages</h3>
          <p>Check notifications and stay in touch.</p>
        </div>

       
        </div>
      </div>
    
  )
}

export default Home
