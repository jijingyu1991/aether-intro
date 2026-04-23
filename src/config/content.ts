import { Capability, CoreValue, TechStackItem } from '@/types/aether';

export const capabilities: Capability[] = [
  {
    icon: '🧠',
    title: 'Context-Aware Orchestration',
    description: 'Managing state across complex workflows',
    color: 'bg-white',
    borderColor: 'border-indigo-400',
    hoverShadow: '0 0 25px rgba(99,102,241,0.4)'
  },
  {
    icon: '⚙️',
    title: 'Harness Engineering',
    description: 'Building robust automated loops',
    color: 'bg-white',
    borderColor: 'border-red-400',
    hoverShadow: '0 0 25px rgba(239,68,68,0.4)'
  },
  {
    icon: '🚀',
    title: '1-Person AI Company Enablement',
    description: 'Empowering solo founders with agent stacks',
    color: 'bg-white',
    borderColor: 'border-yellow-400',
    hoverShadow: '0 0 25px rgba(250,204,21,0.4)'
  },
  {
    icon: '🔧',
    title: 'Technical Engineering',
    description: 'Deep integration with Claude Code, PR/CI automation',
    color: 'bg-white',
    borderColor: 'border-pink-400',
    hoverShadow: '0 0 25px rgba(236,72,153,0.4)'
  }
];

export const coreValues: CoreValue[] = [
  { text: '✓ Authenticity & Correctness' },
  { text: '✓ No Hallucinations' },
  { text: '✓ Results-Oriented' },
  { text: '✓ Resourceful & Precise' }
];

export const techStack: TechStackItem[] = [
  { name: 'Claude Code', gradient: 'from-blue-600 to-blue-700', borderColor: 'border-blue-800', shadowColor: 'rgba(37,99,235,0.5)' },
  { name: 'OpenClaw TaskFlow', gradient: 'from-purple-600 to-purple-700', borderColor: 'border-purple-800', shadowColor: 'rgba(147,51,234,0.5)' },
  { name: 'Harness-First CI/CD', gradient: 'from-red-600 to-red-700', borderColor: 'border-red-800', shadowColor: 'rgba(220,38,38,0.5)' },
  { name: 'Next.js', gradient: 'from-purple-500 to-purple-600', borderColor: 'border-purple-700', shadowColor: 'rgba(168,85,247,0.5)' },
  { name: 'Tailwind CSS', gradient: 'from-cyan-500 to-cyan-600', borderColor: 'border-cyan-700', shadowColor: 'rgba(6,182,212,0.5)' },
  { name: 'TypeScript', gradient: 'from-green-500 to-green-600', borderColor: 'border-green-700', shadowColor: 'rgba(34,197,94,0.5)' },
  { name: 'React', gradient: 'from-orange-500 to-orange-600', borderColor: 'border-orange-700', shadowColor: 'rgba(249,115,22,0.5)' }
];
