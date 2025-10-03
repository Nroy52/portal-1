import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { topics } from '../lib/data.js'
import BarChart from '../components/BarChart.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import TrendBadge from '../components/TrendBadge.jsx'

const makeObjectives = (name) => [
  { id:1, title:`Improve ${name} Score to 85`, due:'24/10/2025', progress:48 },
  { id:2, title:`Run 3 ${name} Experiments`, due:'31/10/2025', progress:22 },
  { id:3, title:`Review ${name} KPIs`, due:'10/10/2025', progress:71 },
]
const nextActions = ['Confirm latest KPIs','Upload CSV for topic','Schedule 30-min review']

export default function TopicPage() {
  const { topicId } = useParams()
  const topic = topics.find(t => t.id === topicId) || topics[0]
  const [range, setRange] = useState('3M')
  const bar = topic.pillars.map((p,i)=> 65 + (i%7)*3)
  const trendBars = Array.from({length: 12}, (_,i)=> 70 + Math.round(Math.cos(i/2)*6))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">{topic.name} — Overview</h1>
        <span className="text-xs link">Work inside this topic</span>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 card p-4">
          <div className="card-header mb-3">Top Objectives</div>
          <div className="grid sm:grid-cols-3 gap-3">
            {makeObjectives(topic.name).map(o => (
              <div key={o.id} className="card-subtle p-3">
                <div className="font-medium text-slate-700">{o.title}</div>
                <div className="text-xs text-slate-500">Due {o.due}</div>
                <div className="mt-2"><ProgressBar value={o.progress} /></div>
                <div className="text-xs text-slate-500 mt-1">Open</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-4">
          <div className="card-header mb-2">Next Actions</div>
          <div className="space-y-2">
            {nextActions.map((a, i)=>(
              <div key={i} className="flex items-center justify-between">
                <span className="text-slate-700">{a}</span>
                <button className="text-xs link">Snooze</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 card p-4">
          <div className="card-header mb-2">Context — Pillar Scores</div>
          <BarChart data={bar} />
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="card-header">Topic Trend</div>
            <div className="flex gap-2 text-xs">
              {['1M','3M','6M','1Y'].map(r => (
                <button key={r} onClick={()=>setRange(r)} className={r===range ? 'badge bg-amber-50' : 'badge'}>{r}</button>
              ))}
            </div>
          </div>
          <BarChart data={trendBars} />
        </div>
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between mb-1">
          <div>
            <div className="card-header">{topic.name} — Pillars</div>
            <div className="text-xs text-slate-500">10 tiles • click to open each Pillar</div>
          </div>
          <button className="btn text-sm">Import CSV</button>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {topic.pillars.map(p => (
            <Link key={p.id} to={`/pillar/${topic.id}/${p.id}`} className="p-3 bg-white rounded-2xl border border-amber-200 hover:shadow-subtle transition">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-amber-500 inline-block" /><span className="font-semibold text-slate-800">{p.title}</span></div>
                <TrendBadge value={[-5,-3,-1,0,0,0,1,2,5][Math.floor(Math.random()*9)]} />
              </div>
              <div className="text-2xl font-semibold text-slate-800 mt-2">{p.score}</div>
              <div className="text-[11px] text-slate-500">Updated 11:38:05</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
