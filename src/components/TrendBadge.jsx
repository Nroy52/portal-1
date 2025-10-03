import React from 'react'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
export default function TrendBadge({ value = 0 }){
  const isUp = value >= 0
  const Icon = isUp ? ArrowUpRight : ArrowDownRight
  const color = isUp ? 'text-emerald-600' : 'text-rose-600'
  const sign = isUp ? '+' : ''
  return <span className={`inline-flex items-center gap-1 text-xs ${color}`}><Icon size={14} /> {sign}{value}%</span>
}
