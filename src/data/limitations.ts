// Limitations & Challenges — 6 items from the PPT, with severity for styling.

export type Severity = 'critical' | 'warning' | 'caution'

export type Limitation = {
  id: string
  index: string
  severity: Severity
  title: string
  detail: string
}

export const LIMITATIONS: Limitation[] = [
  {
    id: 'los',
    index: '01',
    severity: 'critical',
    title: 'Urban LOS Obstruction',
    detail:
      'Presence of high-rise buildings inside Dhaka makes LOS (Line of Sight) communication very difficult.',
  },
  {
    id: 'manpower',
    index: '02',
    severity: 'warning',
    title: 'Manpower Shortage',
    detail: 'Shortage of manpower to depict deployment of RR Long Links.',
  },
  {
    id: 'weather',
    index: '03',
    severity: 'warning',
    title: 'Pre-Monsoon Weather',
    detail:
      'Pre-monsoon weather in June — risk of rain disrupting outdoor RR / MW terminals and exposed cable runs.',
  },
  {
    id: 'ground',
    index: '04',
    severity: 'caution',
    title: 'Constrained Training Ground',
    detail:
      'Limited training ground area constrains realistic depiction of long RR link distances and relay siting.',
  },
  {
    id: 'emi',
    index: '05',
    severity: 'warning',
    title: 'Dense Urban EMI',
    detail:
      'Dense urban EMI environment within Dhaka Cantt poses RF interference risk for RR and MW links.',
  },
  {
    id: 'nttn',
    index: '06',
    severity: 'caution',
    title: 'Civilian NTTN Reliance',
    detail:
      'Reliance on civilian NTTN providers (Summit, Fiber@Home) for last-mile OF coordination and uptime.',
  },
]
