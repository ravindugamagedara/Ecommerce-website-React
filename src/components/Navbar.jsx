import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
        <div className="navbar-container">
            <Link to = "/" className="navbar-brand">
                Wendy
            </Link>

            <div className="navbar-links">
                <Link to = "/home" className = "navbar-link"> Home </Link>
                <Link to = "/checkout" className = "navbar-link"> Cart </Link>
            </div>

            <div className="navbar-auth">
                <Link to = "/auth" className = "btn btn-secondary"> Login </Link>
                <Link to = "/auth" className = "btn btn-primary"> Sign Up </Link>
            </div>

        </div>
    </nav>
  )
}
