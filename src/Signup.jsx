import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import './Signup.css'

function Signup() {
    var navigate = useNavigate()
    var [name, setName] = useState("")
    var [email, setEmail] = useState("")
    var [password, setPassword] = useState("")

    var handleName = (e) => setName(e.target.value)
    var handleEmail = (e) => setEmail(e.target.value)
    var handlePassword = (e) => setPassword(e.target.value)

    console.log(name)
    console.log(email)
    console.log(password)

    async function createAccount() {
        try {
            var formData = {
                myName: name,
                myEmail: email,
                myPassword: password
            }

            var response = await fetch("https://690c771ca6d92d83e84ddc47.mockapi.io/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            })

            if (response.ok) {
                toast.success("Account created successfully!")
                navigate("/login")
                setName("")
                setEmail("")
                setPassword("")
            } else {
                toast.error("Failed to create account. Please try again.")
            }
        } catch (error) {
            console.error("Error creating account:", error)
            toast.error("An error occurred while creating your account.")
        }
    }

    return (
        <div className="signup-page">
            <div className="signup-container">
                
                <h1 className="signup-subtitle">Create Account</h1>

                <label>Name</label>
                <input value={name} onChange={handleName} type="text" placeholder="Enter your name" />

                <label>Email</label>
                <input value={email} onChange={handleEmail} type="email" placeholder="Enter your email" />

                <label>Password</label>
                <input value={password} onChange={handlePassword} type="password" placeholder="Enter your password" />

                <button onClick={createAccount}>Sign Up</button>

                <p className="login-text">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    )
}

export default Signup