import React from 'react'
import { Link } from 'react-router-dom'
import { topics, aiNotes } from '../lib/data.js'
import ProgressBar from '../components/ProgressBar.jsx'
import BarChart from '../components/BarChart.jsx'
import TrendBadge from '../components/TrendBadge.jsx'

const topObjectives = [
  { id:1, title:'Ship MVP Dashboard', due:'24/10/2025', progress:68 },
  { id:2, title:'10k Steps Daily (30-day streak)', due:'02/11/2025', progress:54 },
  { id:3, title:'Add Dentally Integration', due:'24/10/2025', progress:28 },
]
const nextActions = ['Schedule KPI review','Upload September finance CSV','Plan 3 cardio sessions']
const priorityAlerts = [
  { id:1, text:'Re-consent Trading 212 API', due:'05/10/2025' },
  { id:2, text:'Milestone: Launch MVP Dashboard', due:'08/10/2025' },
  { id:3, text:'Sleep score trending down (-8%)', due:'—' },
]

export default function Dashboard() {
  const netWorth = '£1,482,300'
  const netBars = Array.from({length: 24}, (_,i)=> 60 + (i%5)*8)
  const weekly = Array.from({length: 16}, (_,i)=> 70 + Math.round(Math.sin(i/2)*5) )
  const note = aiNotes[0]

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="card-header">Net Worth Today</div>
          <div className="text-3xl font-bold mt-1">{netWorth}</div>
          <div className="text-xs text-slate-500 mt-1">vs last week: <span className="text-emerald-600 font-medium">+2.1%</span></div>
          <div className="mt-2"><BarChart data={netBars} width={520} height={120} /></div>
        </div>
        <div className="card p-4">
          <div className="card-header">12-month Target</div>
          <div className="text-2xl font-semibold mt-1">£2,000,000</div>
          <div className="mt-2"><ProgressBar value={42} /></div>
          <div className="text-xs text-slate-500 mt-1">Progress: 42%</div>
        </div>
        <div className="card p-4">
          <div className="card-header flex items-center justify-between"><span>AI Note of the Day</span><button className="btn text-xs px-2 py-1">Open Vault</button></div>
          <div className="text-slate-700 mt-2">{note}</div>
          <div className="text-xs text-slate-500 mt-2">Focus: Health</div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 card p-4">
          <div className="card-header mb-3">Top Objectives</div>
          <div className="grid sm:grid-cols-3 gap-3">
            {topObjectives.map(o => (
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

      <div className="card p-4">
        <div className="flex items-center justify-between mb-1">
          <div>
            <div className="card-header">Core Topics</div>
            <div className="text-xs text-slate-500">10 tiles • click to open each Topic</div>
          </div>
          <button className="btn text-sm">Import CSV</button>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5">
          {topics.map(t => (
            <Link key={t.id} to={`/topic/${t.id}`} className="p-4 bg-white rounded-2xl border border-amber-200 hover:shadow-subtle transition">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-amber-500 inline-block" /><span className="font-semibold text-slate-800">{t.name}</span></div>
                <TrendBadge value={t.trend} />
              </div>
              <div className="text-3xl font-semibold text-slate-800 mt-2">{t.score}</div>
              <div className="text-xs text-slate-500 mt-1">Updated 11:12:55</div>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 card p-4">
          <div className="card-header mb-2">Priority Alerts</div>
          <div className="divide-y">
            {priorityAlerts.map(a => (
              <div key={a.id} className="py-2 flex items-center justify-between">
                <span className="text-slate-700">{a.text}</span>
                <span className="text-xs text-slate-500">Due {a.due}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-4">
          <div className="card-header mb-2">Pillar Spotlight</div>
          <div className="text-xs text-slate-500 mb-2">Weakest 3 — Strongest 2</div>
          {topics[0].pillars.slice(0,5).map((p)=> (
            <div key={p.id} className="mb-2">
              <div className="flex items-center justify-between text-sm"><span>P{p.id} — {p.title}</span><span>{p.score}</span></div>
              <div className="w-full h-2 bg-slate-200 rounded-full"><div className="h-2 bg-black rounded-full" style={{ width: `${p.score}%` }} /></div>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-4">
        <div className="card-header mb-2">Topic Scores — Weekly Trend (mock)</div>
        <BarChart data={weekly} />
      </div>
    </div>
  )
}
