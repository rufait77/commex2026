// Exercise identity + scope — sourced from the NOBO SHONGJOG briefing PPT.

export const EXERCISE = {
  codename: 'NOBO SHONGJOG',
  title: 'EX NOBO SHONGJOG',
  event: 'COMEX 2026',
  unit: '11 Signal Battalion',
  role: 'Radio Relay',
  dtgWindow: '131112 JUN 26',
  classification: 'EXERCISE — NOT REAL WORLD',
} as const

export type ScopeCard = {
  id: string
  index: string
  title: string
  blurb: string
}

export const SCOPE: ScopeCard[] = [
  {
    id: 'complan',
    index: '01',
    title: 'COMPLAN',
    blurb: 'Communication plan for the exercise — routing, terminals, equipment.',
  },
  {
    id: 'manpower',
    index: '02',
    title: 'Participation State',
    blurb: 'Manpower committed to the exercise across trades.',
  },
  {
    id: 'equipment',
    index: '03',
    title: 'Eqpt State',
    blurb: 'Equipment held, deployed, and on-loan for the exercise.',
  },
]
