import React from 'react'
const sample = [
  { id: 1, text: 'AI note updated for Leadership', time: '2h' },
  { id: 2, text: 'New contact added: Aisha Khan', time: '5h' },
  { id: 3, text: 'Task due today: Review Q3 macros', time: 'Today' },
]
export default function NotificationDropdown({ onClose }) {
  return (
    <div className="absolute right-0 mt-2 w-80 card p-3">
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold text-slate-700">Notifications</div>
        <button className="text-xs link" onClick={onClose}>Close</button>
      </div>
      <div className="space-y-2">
        {sample.map(n => (
          <div key={n.id} className="p-2 rounded-lg border border-amber-200">
            <div className="text-sm text-slate-700">{n.text}</div>
            <div className="text-xs text-slate-500">{n.time}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
