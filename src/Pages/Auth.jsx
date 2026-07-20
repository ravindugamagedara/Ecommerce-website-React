import React from 'react'

export default function Auth() {

  const[mode , setMode] = React.useState("signup")

  return (
    <div className="page">
      <div className="container">
        <div className="auth-container">
          <h1 className="page-title">
            {mode === "signup" ? "Sign Up" : "Login"}
          </h1>

          <form action="" className="auth-form">

            <div className="form-group">
              <label className="form-label" htmlFor="email">
                Email
              </label>
              <input type="email" className="form-input" id="email" />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">
                Password
              </label>
              <input type="password" className="form-input" id="password" />
            </div>

          <button className="btn btn-primary btn-large" type="submit">
            {mode === "signup" ? "Sign Up" : "Login"}
          </button>

          </form>

          <div className="auth-switch">
            {mode === "signup" ? (
            <p>Already have an account?{""} <span className="auth-link" onClick = {() => setMode("login")}>Login</span></p>
            ) : (
            <p>Don't have an account?{""}<span className="auth-link" onClick = {() => setMode("signup")}>Sign Up</span></p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
