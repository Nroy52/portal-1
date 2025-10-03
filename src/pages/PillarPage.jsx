import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { topics } from '../lib/data.js'
import { getLS, setLS } from '../lib/storage.js'
import BarChart from '../components/BarChart.jsx'

export default function PillarPage() {
  const { topicId, pillarId } = useParams()
  const topic = topics.find(t => t.id === topicId) || topics[0]
  const base = topic.pillars.find(p => p.id === pillarId) || topic.pillars[0]
  const key = `pillar_${topicId}_${pillarId}`
  const [pillar, setPillar] = useState(getLS(key, base))
  const [newMicro, setNewMicro] = useState('')

  useEffect(()=> setLS(key, pillar), [pillar])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-700">{base.title}</h1>
        <span className="badge">Score {pillar.score}</span>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 card p-4 space-y-3">
          <div className="card-header">Overview</div>
          <p className="text-slate-700">Macros and micros tracked below. Edit to your preference; changes save to your browser.</p>
          <BarChart data={pillar.series} width={520} height={140} />
          <div>
            <div className="font-semibold mb-1">Macros</div>
            <ul className="list-disc list-inside text-slate-700">{pillar.macros.map((m, idx) => <li key={idx}>{m}</li>)}</ul>
          </div>
          <div>
            <div className="font-semibold mb-1">Micros</div>
            <div className="space-y-2">
              {pillar.micros.map((m, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input className="input" value={m} onChange={e => {
                    const clone = {...pillar}; clone.micros[idx] = e.target.value; setPillar(clone)
                  }}/>
                  <button className="btn" onClick={()=>{ const clone = {...pillar}; clone.micros.splice(idx,1); setPillar(clone) }}>Remove</button>
                </div>
              ))}
              <div className="flex gap-2">
                <input className="input" placeholder="New micro" value={newMicro} onChange={e=>setNewMicro(e.target.value)} />
                <button className="btn" onClick={()=>{ if(!newMicro) return; const clone = {...pillar}; clone.micros.push(newMicro); setPillar(clone); setNewMicro('') }}>Add</button>
              </div>
            </div>
          </div>
        </div>
        <div className="card p-4 space-y-3">
          <div className="card-header">Quick Edit</div>
          <label className="text-sm text-slate-600">Score</label>
          <input type="number" className="input" value={pillar.score} onChange={e=> setPillar({...pillar, score: Number(e.target.value)})}/>
          <label className="text-sm text-slate-600">Add Macro</label>
          <input className="input" placeholder="New macro" onKeyDown={(e)=>{
            if(e.key==='Enter' && e.currentTarget.value){ const clone = {...pillar}; clone.macros.push(e.currentTarget.value); setPillar(clone); e.currentTarget.value='' }
          }}/>
        </div>
      </div>
    </div>
  )
}
