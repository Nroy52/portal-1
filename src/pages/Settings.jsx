import React, { useEffect, useState } from 'react'
import { getLS, setLS } from '../lib/storage.js'
export default function Settings() {
  const [prefs, setPrefs] = useState(getLS('prefs', { dark:false }))
  useEffect(()=> setLS('prefs', prefs), [prefs])
  useEffect(()=> { document.documentElement.classList.toggle('dark', prefs.dark) }, [prefs.dark])
  return (
    <div className="card p-4 space-y-3 max-w-lg">
      <div className="card-header">Settings</div>
      <label className="flex items-center gap-2"><input type="checkbox" checked={prefs.dark} onChange={()=> setPrefs({...prefs, dark: !prefs.dark})} /><span className="text-slate-700">Dark mode (demo)</span></label>
      <div className="text-sm text-slate-500">Note: base palette uses a light gradient; this toggle is demonstrative.</div>
    </div>
  )
}
