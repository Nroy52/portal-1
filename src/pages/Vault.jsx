import React, { useState } from 'react'
const getPin = () => localStorage.getItem('vault_pin') || ''
const setPin = (v) => localStorage.setItem('vault_pin', v)
export default function Vault() {
  const [pin, setPinState] = useState(getPin())
  const [input, setInput] = useState('')
  const [stage, setStage] = useState(pin ? 'enter' : 'set')
  const [unlocked, setUnlocked] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    if(stage === 'set'){ if(input.length < 4) return alert('PIN must be 4+ digits'); setPin(input); setPinState(input); setStage('enter'); setInput(''); alert('PIN set. Enter it to unlock.') }
    else { if(input === pin){ setUnlocked(true) } else alert('Wrong PIN'); setInput('') }
  }
  return (
    <div className="max-w-md">
      <div className="card p-4 space-y-3">
        <div className="card-header">Vault</div>
        <form onSubmit={submit} className="space-y-2">
          <input className="input" placeholder={stage==='set' ? 'Set PIN' : 'Enter PIN'} value={input} onChange={e=>setInput(e.target.value)} />
          <button className="btn w-full">{stage==='set' ? 'Set PIN' : 'Unlock'}</button>
        </form>
      </div>
      {unlocked && (<div className="card p-4 mt-4"><div className="card-header">Secret Area</div><p className="text-slate-700">Your protected notes and files live here (demo).</p></div>)}
    </div>
  )
}
