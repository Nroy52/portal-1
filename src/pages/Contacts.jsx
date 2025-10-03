import React, { useState } from 'react'
import { contactsSeed } from '../lib/data.js'

export default function Contacts() {
  const [rows] = useState(contactsSeed)
  return (
    <div className="space-y-4">
      <div>
        <div className="text-3xl font-bold text-slate-800">Contacts</div>
        <div className="text-slate-500">Your professional network directory (demo data).</div>
      </div>
      <div className="bg-white rounded-2xl shadow-subtle overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-slate-600">
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Company / Role</th>
              <th className="px-6 py-3">Contact</th>
              <th className="px-6 py-3">Location</th>
              <th className="px-6 py-3">Tier</th>
              <th className="px-6 py-3">Types</th>
              <th className="px-6 py-3">RSI</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className="border-t">
                <td className="px-6 py-4 font-semibold">{r.name}</td>
                <td className="px-6 py-4"><div className="font-medium">{r.company}</div><div className="text-slate-500 text-xs">{r.role}</div></td>
                <td className="px-6 py-4"><div>{r.email}</div><div className="text-slate-500 text-xs">{r.phone}</div></td>
                <td className="px-6 py-4">{r.location}</td>
                <td className="px-6 py-4">{r.tier}</td>
                <td className="px-6 py-4"><div className="flex flex-wrap gap-2">{r.types.map(t => <span key={t} className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs">{t}</span>)}</div></td>
                <td className="px-6 py-4"><span className={`px-2 py-0.5 rounded-full text-xs ${r.rsi==='Key'?'bg-emerald-50 text-emerald-700': r.rsi==='Valued'?'bg-amber-50 text-amber-700':'bg-slate-100 text-slate-700'}`}>{r.rsi}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
