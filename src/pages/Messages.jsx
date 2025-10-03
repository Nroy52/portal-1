import React from 'react'
const msgs = [
  { id: 1, from: 'Coach', snippet: 'Great progress on Strategy this week...' },
  { id: 2, from: 'Ops', snippet: 'Reminder: Update the MSA template.' },
  { id: 3, from: 'AI', snippet: 'Suggested micro for Health: 10-minute walk.' },
]
export default function Messages() {
  return (
    <div className="card p-4">
      <div className="card-header mb-2">Inbox (demo)</div>
      <div className="divide-y">
        {msgs.map(m => (<div key={m.id} className="py-3"><div className="font-medium text-slate-700">{m.from}</div><div className="text-sm text-slate-500">{m.snippet}</div></div>))}
      </div>
    </div>
  )
}
