export const topics = [
  'Leadership','Health','Wealth','Strategy','Learning','Operations','Creativity','Relationships','Productivity','Wellbeing'
].map((name, idx) => ({
  id: String(idx+1),
  name,
  score: Math.floor(60 + Math.random()*40),
  trend: [-5,-4,-3,-2,-1,0,1,2,3,4,5][Math.floor(Math.random()*11)],
  series: Array.from({length: 16}, () => Math.floor(50 + Math.random()*50)),
  pillars: Array.from({length: 10}, (_,i)=> ({
    id: String(i+1),
    title: `${name} Pillar ${i+1}`,
    score: Math.floor(60 + Math.random()*25),
    macros: ['Define quarterly objective','Weekly review and adjust','Monthly deep dive'],
    micros: ['Micro task A','Micro task B','Micro task C'],
    series: Array.from({length: 12}, () => Math.floor(50 + Math.random()*40)),
  }))
}))

export const credentialsSeed = [
  { id: 1, title: 'Email Account', username: 'jai@example.com', password: 'hunter2' }
]

export const contactsSeed = [
  { id:1, name:'Aisha Khan', company:'NorthCap', role:'Partner', email:'aisha@northcap.co', phone:'+44 7700 900001', location:'London', tier:'Inner', types:['investor','advisor'], rsi:'Key' },
  { id:2, name:'Carlos Mendes', company:'FlowOps', role:'COO', email:'carlos@flowops.io', phone:'+1 415 555 0198', location:'San Francisco', tier:'Professional', types:['partner'], rsi:'Valued' },
  { id:3, name:'Hannah Lee', company:'NHS', role:'Procurement', email:'hannah@nhs.org', phone:'+44 20 0000 0000', location:'Manchester', tier:'Professional', types:['client','regulator'], rsi:'Valued' },
  { id:4, name:'Priya Patel', company:'SeedFund', role:'Analyst', email:'priya@seedfund.vc', phone:'+44 7700 900002', location:'London', tier:'Extended', types:['investor'], rsi:'Standard' },
]

export const dutiesTemplates = {
  Daily: {
    'Morning Routine': ['Morning meditation','Review daily objectives','Check priority emails'],
    'Evening Routine': ['Evening reflection',"Plan tomorrow's tasks"]
  },
  Weekly: { 'Weekly Review': ['Plan week','Review KPIs','Inbox zero'] },
  Monthly: { 'Monthly Review': ['Deep dive metrics','Adjust goals'] },
  Quarterly: { 'Quarterly Review': ['OKR update','Strategy check'] },
  Yearly: { 'Annual Planning': ['Annual goals','Budget review'] }
}

export const aiNotes = [
  'Focus on compounding small wins today.',
  'Refactor one workflow to save 10 minutes/day.',
  'Delegate a task that drains your energy.'
]
