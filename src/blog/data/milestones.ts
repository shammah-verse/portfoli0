export interface Milestone {
  id: string
  title: string
  date: string
  impact: string
  sourceUrl?: string
}

export const milestonesData: Milestone[] = [
  {
    id: 'm-1',
    title: 'First Commercial Quantum Computer',
    date: '2025-11-01',
    impact: 'Marks the beginning of commercial viability for quantum algorithms, heavily impacting cryptography and material science.',
  },
  {
    id: 'm-2',
    title: 'AGI Benchmark Passed',
    date: '2026-02-15',
    impact: 'A general-purpose AI model passed the rigorous Turing-extended benchmark, signaling a monumental shift in software engineering and automation.',
  },
  {
    id: 'm-3',
    title: 'WebAssembly GC standard finalized',
    date: '2026-04-20',
    impact: 'Enables high-level languages like Java and C# to run natively in the browser with near-native performance, revolutionizing web development.',
  }
]
