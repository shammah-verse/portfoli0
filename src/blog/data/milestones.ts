export interface Milestone {
  id: string
  title: string
  date: string
  impact: string
  sourceUrl?: string
  region: string
  imageUrl: string
}

export const milestonesData: Milestone[] = [
  {
    id: 'm-1',
    title: 'The World Wide Web',
    date: '1989-03-01',
    region: 'Europe (CERN, Switzerland)',
    impact: 'Tim Berners-Lee invented the World Wide Web, fundamentally changing global communication, commerce, and information sharing.',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'm-2',
    title: 'Mobile Money Revolution (M-Pesa)',
    date: '2007-03-01',
    region: 'Africa (Kenya)',
    impact: 'Kenya pioneered mobile money with M-Pesa, allowing millions without bank accounts to transfer money via SMS, revolutionizing financial inclusion globally.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/M-PESA_LOGO-01.svg/512px-M-PESA_LOGO-01.svg.png',
  },
  {
    id: 'm-3',
    title: 'Semiconductor Dominance',
    date: '1987-02-21',
    region: 'Asia (Taiwan)',
    impact: 'The founding of TSMC pioneered the pure-play foundry business model, making Taiwan the undisputed global hub for advanced microchip manufacturing.',
    imageUrl: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'm-4',
    title: 'Silicon Valley & The Personal Computer',
    date: '1976-04-01',
    region: 'North America (USA)',
    impact: 'The birth of Apple and the PC revolution in Silicon Valley democratized computing power, putting a computer in homes and transforming modern society.',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
  }
]
