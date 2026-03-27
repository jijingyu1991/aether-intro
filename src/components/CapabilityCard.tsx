import { motion } from 'framer-motion';
import { Capability } from '@/types/aether';

interface CapabilityCardProps {
  capability: Capability;
  delay: number;
}

export function CapabilityCard({ capability, delay }: CapabilityCardProps) {
  return (
    <motion.div
      className={`${capability.color} rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-xl border-4 ${capability.borderColor} cursor-pointer`}
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.05, rotateY: 5, boxShadow: capability.hoverShadow }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="text-4xl sm:text-5xl mb-3">{capability.icon}</div>
      <h3 className="text-lg sm:text-xl font-bold text-blue-700 mb-2">{capability.title}</h3>
      <p className="text-gray-600 text-sm">{capability.description}</p>
    </motion.div>
  );
}
