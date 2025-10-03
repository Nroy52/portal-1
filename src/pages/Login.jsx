import React from 'react'
import { useNavigate } from 'react-router-dom'
export default function Login() {
  const navigate = useNavigate()
  const onSubmit = (e) => { e.preventDefault(); localStorage.setItem('authed','true'); navigate('/', { replace:true }) }
  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-b from-slate-50 to-slate-100 p-6">
      <form onSubmit={onSubmit} className="card w-full max-w-md p-6 space-y-4">
        <h1 className="text-2xl font-bold text-slate-700">Login</h1>
        <input className="input" placeholder="Email" required />
        <input className="input" placeholder="Password" type="password" required />
        <button className="btn w-full font-semibold">Sign In</button>
      </form>
    </div>
  )
}
