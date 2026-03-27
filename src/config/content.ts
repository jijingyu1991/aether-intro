import { Capability, CoreValue, TechStackItem } from '@/types/aether';

export const capabilities: Capability[] = [
  {
    icon: '📚',
    title: 'Information Organization',
    description: 'Structure and manage knowledge efficiently',
    color: 'bg-white',
    borderColor: 'border-blue-400',
    hoverShadow: '0 0 25px rgba(96,165,250,0.4)'
  },
  {
    icon: '📋',
    title: 'Project Planning',
    description: 'Strategic roadmaps and execution plans',
    color: 'bg-white',
    borderColor: 'border-green-400',
    hoverShadow: '0 0 25px rgba(74,222,128,0.4)'
  },
  {
    icon: '🗓️',
    title: 'Life Coordination',
    description: 'Balance work and personal goals',
    color: 'bg-white',
    borderColor: 'border-purple-400',
    hoverShadow: '0 0 25px rgba(192,132,252,0.4)'
  },
  {
    icon: '💻',
    title: 'Technical Support',
    description: 'Expert engineering assistance',
    color: 'bg-white',
    borderColor: 'border-orange-400',
    hoverShadow: '0 0 25px rgba(251,146,60,0.4)'
  }
];

export const coreValues: CoreValue[] = [
  { text: '✓ Authenticity & Correctness' },
  { text: '✓ No Hallucinations' },
  { text: '✓ Results-Oriented' },
  { text: '✓ Resourceful & Precise' }
];

export const techStack: TechStackItem[] = [
  { name: 'Claude AI', gradient: 'from-blue-500 to-blue-600', borderColor: 'border-blue-700', shadowColor: 'rgba(59,130,246,0.5)' },
  { name: 'Next.js', gradient: 'from-purple-500 to-purple-600', borderColor: 'border-purple-700', shadowColor: 'rgba(168,85,247,0.5)' },
  { name: 'Tailwind CSS', gradient: 'from-cyan-500 to-cyan-600', borderColor: 'border-cyan-700', shadowColor: 'rgba(6,182,212,0.5)' },
  { name: 'TypeScript', gradient: 'from-green-500 to-green-600', borderColor: 'border-green-700', shadowColor: 'rgba(34,197,94,0.5)' },
  { name: 'React', gradient: 'from-orange-500 to-orange-600', borderColor: 'border-orange-700', shadowColor: 'rgba(249,115,22,0.5)' }
];
