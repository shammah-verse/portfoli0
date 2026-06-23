export interface TechNewsItem {
  id: string
  title: string
  date: string
  summary: string
  sourceName: string
  sourceUrl: string
  sourceIcon?: string
  category: string
}

export const techNewsData: TechNewsItem[] = [
  {
    id: 'news-1',
    title: 'OpenAI announces new reasoning models',
    date: '2026-05-12',
    summary: 'OpenAI has released its latest suite of reasoning models, offering unprecedented capabilities in complex problem-solving and logical deduction.',
    sourceName: 'TechCrunch',
    sourceUrl: 'https://techcrunch.com',
    category: 'AI',
  },
  {
    id: 'news-2',
    title: 'Vercel introduces next-generation Edge Compute',
    date: '2026-06-01',
    summary: 'The new edge infrastructure promises sub-10ms response times globally, heavily optimizing Next.js and React server components.',
    sourceName: 'Vercel Blog',
    sourceUrl: 'https://vercel.com/blog',
    category: 'Cloud',
  },
  {
    id: 'news-3',
    title: 'Major breakthrough in quantum error correction',
    date: '2026-06-15',
    summary: 'Researchers have demonstrated a practical quantum error correction mechanism, bringing fault-tolerant quantum computing closer to reality.',
    sourceName: 'MIT Technology Review',
    sourceUrl: 'https://technologyreview.com',
    category: 'Quantum',
  }
]
