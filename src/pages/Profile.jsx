import React, { useEffect, useState } from 'react'
import BarChart from '../components/BarChart.jsx'
import { getLS, setLS } from '../lib/storage.js'

export default function Profile() {
  const [name, setName] = useState(getLS('profile_name', 'Dr. Jai Prathap Reddy'))
  const [details, setDetails] = useState(getLS('profile_details', 'Senior clinician and operator focused on compounding growth across Leadership, Health, and Strategy.'))
  const [photo, setPhoto] = useState(localStorage.getItem('profile_photo') || '')
  useEffect(()=> setLS('profile_name', name), [name])
  useEffect(()=> setLS('profile_details', details), [details])
  useEffect(()=> { if(photo) localStorage.setItem('profile_photo', photo) }, [photo])

  const series = Array.from({length: 12}, ()=> Math.floor(40 + Math.random()*60))
  const onPick = (e) => { const f = e.target.files?.[0]; if(!f) return; const r = new FileReader(); r.onload = ()=> setPhoto(r.result); r.readAsDataURL(f) }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card-subtle p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white border border-amber-200 grid place-items-center"><span className="text-sm font-bold">JPR</span></div>
            <div className="font-semibold text-slate-700">Profile</div>
          </div>
          <div className="h-36 w-36 rounded-2xl bg-slate-200 grid place-items-center overflow-hidden">
            {photo ? <img src={photo} className="h-full w-full object-cover" /> : <span className="text-slate-500">No photo</span>}
          </div>
          <label className="text-sm text-slate-600">Change photo</label>
          <input type="file" accept="image/*" onChange={onPick} className="text-sm" />
        </div>

        <div className="md:col-span-2 card-subtle p-5 space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div><label className="text-xs text-slate-500">Name</label><input className="input mt-1" value={name} onChange={e=>setName(e.target.value)} /></div>
            <div><label className="text-xs text-slate-500">Next Action</label><input className="input mt-1" defaultValue="Schedule Strategy Pillar 3 deep dive." /></div>
          </div>
          <div><label className="text-xs text-slate-500">Summary</label><textarea className="input h-28 mt-1" value={details} onChange={e=>setDetails(e.target.value)} /></div>
          <div className="mt-1"><BarChart data={series} width={520} height={120} /></div>
        </div>
      </div>
    </div>
  )
}
