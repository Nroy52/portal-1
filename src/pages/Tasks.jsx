import React, { useEffect, useMemo, useState } from 'react'
import { getLS, setLS } from '../lib/storage.js'

const COLUMNS = ['To Do','In Progress','Done']

export default function Tasks() {
  const [tasks, setTasks] = useState(getLS('kanban_tasks', []))
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ title:'', desc:'', assignee:'', deadline:'', kpi:'', priority:'Medium', status:'To Do' })
  useEffect(()=> setLS('kanban_tasks', tasks), [tasks])

  const grouped = useMemo(()=> {
    const g = { 'To Do':[], 'In Progress':[], 'Done':[] }
    tasks.forEach(t => g[t.status].push(t)); return g
  }, [tasks])

  const create = () => { if(!form.title) return; setTasks(tasks.concat({ id: Date.now(), ...form })); setOpen(false); setForm({ title:'', desc:'', assignee:'', deadline:'', kpi:'', priority:'Medium', status:'To Do' }) }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold">Tasksheet</div>
        <button className="btn" onClick={()=>setOpen(true)}>+ Add Task</button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {COLUMNS.map(col => (
          <div key={col} className="card p-3">
            <div className="font-semibold mb-2">{col}</div>
            <div className="space-y-3">
              {grouped[col].map(t => (
                <div key={t.id} className="p-3 rounded-lg border">
                  <div className="font-semibold">{t.title}</div>
                  <div className="text-sm text-slate-600">{t.desc}</div>
                  <div className="text-xs text-slate-500 mt-1 flex gap-3">
                    <span className="badge">{t.priority}</span>
                    {t.deadline && <span>🗓 {t.deadline}</span>}
                  </div>
                  <div className="text-xs mt-2">Assigned to: {t.assignee || '—'}</div>
                  <div className="flex gap-2 mt-2">
                    {COLUMNS.filter(c=>c!==t.status).map(c => (
                      <button key={c} className="text-xs link" onClick={()=> setTasks(tasks.map(x => x.id===t.id ? {...x, status:c} : x))}>Move to {c}</button>
                    ))}
                    <button className="ml-auto text-xs text-rose-600" onClick={()=> setTasks(tasks.filter(x=>x.id!==t.id))}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/50 grid place-items-center">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
            <div className="text-xl font-semibold mb-4">Create New Task</div>
            <div className="grid md:grid-cols-2 gap-3">
              <div><label className="text-sm">Task Title</label><input className="input mt-1" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} /></div>
              <div><label className="text-sm">Deadline</label><input className="input mt-1" placeholder="dd/mm/yyyy" value={form.deadline} onChange={e=>setForm({...form, deadline:e.target.value})} /></div>
              <div className="md:col-span-2"><label className="text-sm">Description</label><textarea className="input mt-1 h-24" value={form.desc} onChange={e=>setForm({...form, desc:e.target.value})} /></div>
              <div><label className="text-sm">Assigned To</label><input className="input mt-1" value={form.assignee} onChange={e=>setForm({...form, assignee:e.target.value})} /></div>
              <div><label className="text-sm">KPI Phase</label><input className="input mt-1" value={form.kpi} onChange={e=>setForm({...form, kpi:e.target.value})} /></div>
              <div><label className="text-sm">Priority</label>
                <select className="input mt-1" value={form.priority} onChange={e=>setForm({...form, priority:e.target.value})}>
                  <option>High</option><option>Medium</option><option>Low</option>
                </select>
              </div>
              <div><label className="text-sm">Column</label>
                <select className="input mt-1" value={form.status} onChange={e=>setForm({...form, status:e.target.value})}>
                  {COLUMNS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button className="btn" onClick={()=>setOpen(false)}>Cancel</button>
              <button className="btn" onClick={create}>Create Task</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
