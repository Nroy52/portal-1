import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, MessageSquare, Search } from 'lucide-react'
import NotificationDropdown from './notifications/NotificationDropdown.jsx'
import logo from '../assets/logo.png'

export default function Topbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-20 bg-gradient-to-b from-slate-50 to-slate-100/80 backdrop-blur border-b border-amber-200">
      <div className="flex items-center gap-3 px-4 md:px-6 py-3">
        {/* LEFT: JPR logo button */}
        <button
          onClick={() => navigate('/profile')}
          title="Open Profile"
          className="h-10 w-10 grid place-items-center rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition"
        >
          <img src={logo} alt="JPR Logo" className="h-8 w-8 object-contain" />
        </button>

        {/* CENTER: Search bar */}
        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search..."
              className="w-full h-10 pl-10 pr-3 rounded-lg border border-slate-200 bg-white shadow-inner text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
            />
          </div>
        </div>

        {/* RIGHT: Messenger + Notifications */}
        <button
          title="Messenger"
          onClick={() => navigate('/messages')}
          className="h-10 w-10 grid place-items-center rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition"
        >
          <MessageSquare size={18} />
        </button>

        <div className="relative">
          <button
            title="Notifications"
            onClick={() => setOpen(v => !v)}
            className="h-10 w-10 grid place-items-center rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition"
          >
            <Bell size={18} />
          </button>
          {open && <NotificationDropdown onClose={() => setOpen(false)} />}
        </div>
      </div>
    </header>
  )
}


