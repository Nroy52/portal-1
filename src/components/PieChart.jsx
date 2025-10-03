import React from 'react'
export default function PieChart({ values = [] , size = 180 }){
  const total = values.reduce((a,b)=>a+b,0) || 1
  let acc = 0
  const radius = size/2 - 6
  const center = size/2
  const arcs = values.map((v, i) => {
    const start = (acc/total)*2*Math.PI
    acc += v
    const end = (acc/total)*2*Math.PI
    const x1 = center + radius*Math.cos(start), y1 = center + radius*Math.sin(start)
    const x2 = center + radius*Math.cos(end),   y2 = center + radius*Math.sin(end)
    const large = end - start > Math.PI ? 1 : 0
    const d = `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${large} 1 ${x2} ${y2} Z`
    const gray = 30 + (i*20)%180
    return <path key={i} d={d} fill={`rgb(${gray},${gray},${gray})`} />
  })
  return <svg width={size} height={size}><g>{arcs}</g></svg>
}
