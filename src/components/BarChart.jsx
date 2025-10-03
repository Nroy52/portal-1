import React from 'react'
export default function BarChart({ data = [] , width = 520, height = 200 }){
  const pad = 24
  if(!data.length) return null
  const max = Math.max(...data)
  const bw = (width - pad*2) / data.length
  return (
    <svg width={width} height={height}>
      <rect x="0" y="0" width={width} height={height} fill="white" rx="12" />
      {data.map((v,i)=>{
        const x = pad + i*bw + 2
        const barH = ((v)/(max||1))*(height - pad*2)
        const y = height - pad - barH
        return <rect key={i} x={x} y={y} width={bw-4} height={barH} fill="black" />
      })}
    </svg>
  )
}
