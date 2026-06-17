export type SectionId = 'overview' | 'complan' | 'manpower' | 'equipment' | 'limitations'

export const SECTIONS: { id: SectionId; label: string; glyph: string }[] = [
  { id: 'overview', label: 'Overview', glyph: '◈' },
  { id: 'complan', label: 'COMPLAN', glyph: '◭' },
  { id: 'manpower', label: 'Manpower', glyph: '▤' },
  { id: 'equipment', label: 'Equipment', glyph: '▣' },
  { id: 'limitations', label: 'Limitations', glyph: '⚠' },
]
