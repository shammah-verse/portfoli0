export interface TechNewsItem {
  id: string
  title: string
  date: string
  summary: string
  sourceName: string
  sourceUrl: string
  sourceIcon?: string
  category: string
  imageUrl: string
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
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'news-2',
    title: 'Vercel introduces next-generation Edge Compute',
    date: '2026-06-01',
    summary: 'The new edge infrastructure promises sub-10ms response times globally, heavily optimizing Next.js and React server components.',
    sourceName: 'Vercel Blog',
    sourceUrl: 'https://vercel.com/blog',
    category: 'Cloud',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'news-3',
    title: 'Major breakthrough in quantum error correction',
    date: '2026-06-15',
    summary: 'Researchers have demonstrated a practical quantum error correction mechanism, bringing fault-tolerant quantum computing closer to reality.',
    sourceName: 'MIT Technology Review',
    sourceUrl: 'https://technologyreview.com',
    category: 'Quantum',
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'news-4',
    title: 'SpaceX Starship Completes First Commercial Payload Delivery',
    date: '2026-06-20',
    summary: 'SpaceX has successfully deployed a massive constellation of next-gen satellites in a single Starship launch, drastically reducing orbital delivery costs.',
    sourceName: 'Space.com',
    sourceUrl: 'https://space.com',
    category: 'Space',
    imageUrl: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'news-5',
    title: 'Apple Intelligence Rolling Out to iOS 20',
    date: '2026-06-22',
    summary: 'Apple has begun rolling out its deeply integrated on-device AI features, completely overhauling how Siri interacts with third-party applications.',
    sourceName: 'The Verge',
    sourceUrl: 'https://theverge.com',
    category: 'Consumer Tech',
    imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'news-6',
    title: 'Neuralink Human Trials Show 99% Success Rate',
    date: '2026-06-18',
    summary: 'The latest batch of Neuralink patients have reported unprecedented control over digital interfaces with zero hardware rejection over a 12-month period.',
    sourceName: 'Wired',
    sourceUrl: 'https://wired.com',
    category: 'Biotech',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop'
  }
]
