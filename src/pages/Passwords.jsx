import React, { useEffect, useState } from 'react'
import { Eye, Copy, Trash2, KeyRound, FilePlus } from 'lucide-react'
import { getLS, setLS } from '../lib/storage.js'
import { credentialsSeed } from '../lib/data.js'

export default function Passwords() {
  const [tab, setTab] = useState('Passwords')
  const [items, setItems] = useState(getLS('credentials', credentialsSeed))
  const [form, setForm] = useState({ title:'', username:'', password:'' })
  useEffect(()=> setLS('credentials', items), [items])

  const add = () => {
    if(!form.title || !form.username || !form.password) return
    setItems(items.concat({ id: Date.now(), ...form }))
    setForm({ title:'', username:'', password:'' })
  }

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex gap-3">
        <button className={`px-4 py-2 rounded-xl border ${tab==='Passwords'?'bg-white shadow-subtle':''}`} onClick={()=>setTab('Passwords')}>
          <span className="inline-flex items-center gap-2"><KeyRound size={16}/> Passwords</span>
        </button>
        <button className={`px-4 py-2 rounded-xl border ${tab==='Documents'?'bg-white shadow-subtle':''}`} onClick={()=>setTab('Documents')}>
          <span className="inline-flex items-center gap-2"><FilePlus size={16}/> Documents</span>
        </button>
      </div>

      {tab==='Passwords' && (
        <>
          {/* Add new */}
          <div className="card p-4">
            <div className="text-xl font-semibold mb-3">+ Add New Password</div>
            <div className="grid md:grid-cols-3 gap-3 items-end">
              <div><label className="text-sm text-slate-600">Title</label><input className="input mt-1" placeholder="e.g., Email Account" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} /></div>
              <div><label className="text-sm text-slate-600">Username/Email</label><input className="input mt-1" placeholder="username@example.com" value={form.username} onChange={e=>setForm({...form, username:e.target.value})} /></div>
              <div className="flex gap-2">
                <div className="flex-1"><label className="text-sm text-slate-600">Password</label><input className="input mt-1" type="password" placeholder="••••••••" value={form.password} onChange={e=>setForm({...form, password:e.target.value})}/></div>
                <button className="btn h-10 mt-auto" onClick={add}>+</button>
              </div>
            </div>
          </div>

          {/* Saved */}
          <div className="card p-4">
            <div className="text-xl font-semibold mb-3">Saved Passwords</div>
            <div className="space-y-3">
              {items.map(it => (
                <div key={it.id} className="p-4 rounded-xl border border-amber-200 flex items-center justify-between bg-amber-50/20">
                  <div>
                    <div className="font-semibold">{it.title}</div>
                    <div className="text-slate-500 text-sm">{it.username}</div>
                    <div className="text-xl tracking-widest">••••••••</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button title="view" className="link" onClick={()=> alert(it.password)}><Eye size={18}/></button>
                    <button title="copy" className="link" onClick={()=> navigator.clipboard.writeText(it.password)}><Copy size={18}/></button>
                    <button title="delete" className="text-rose-600" onClick={()=> setItems(items.filter(x=>x.id!==it.id))}><Trash2 size={18}/></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {tab==='Documents' && (
        <div className="card p-4">
          <div className="text-slate-600">Upload and store secure files here (demo).</div>
        </div>
      )}
    </div>
  )
}
