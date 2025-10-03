import React from 'react'
import logo from '../assets/logo.png'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Vault as VaultIcon,
  KeyRound,
  Users,
  CheckSquare,
  ListChecks,
  Settings,
  MessageSquare,
} from 'lucide-react'

const linkBase =
  'flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/70 hover:shadow-subtle'
const active = ({ isActive }) =>
  isActive ? `${linkBase} bg-white shadow-subtle` : linkBase

export default function Sidebar() {
  const navigate = useNavigate()

  return (
    <aside className="w-72 hidden md:block p-4 md:p-6">
      <div className="sticky top-4 space-y-2">
        {/* JPR logo button (same style as topbar) */}
        <button
          onClick={() => navigate('/profile')}
          className="h-10 w-10 grid place-items-center rounded-xl bg-white border border-amber-300 shadow-subtle"
          title="Open Profile"
        >
          <img src={logo} alt="JPR Logo" className="h-8 w-8 object-contain" />
        </button>

        {/* NAVIGATION LINKS */}
        <nav className="space-y-1 pt-2">
          <NavLink className={active} to="/">
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          <NavLink className={active} to="/vault">
            <VaultIcon size={18} /> Vault
          </NavLink>
          <NavLink className={active} to="/passwords">
            <KeyRound size={18} /> Password Manager
          </NavLink>
          <NavLink className={active} to="/contacts">
            <Users size={18} /> Contacts
          </NavLink>
          <NavLink className={active} to="/duties">
            <CheckSquare size={18} /> Duties
          </NavLink>
          <NavLink className={active} to="/tasks">
            <ListChecks size={18} /> Tasks
          </NavLink>
          <NavLink className={active} to="/settings">
            <Settings size={18} /> Settings
          </NavLink>
          <NavLink className={active} to="/messages">
            <MessageSquare size={18} /> Messages
          </NavLink>
        </nav>
      </div>
    </aside>
  )
}






