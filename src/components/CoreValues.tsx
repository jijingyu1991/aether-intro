import { motion } from 'framer-motion';
import { CoreValue } from '@/types/aether';

interface CoreValuesProps {
  values: CoreValue[];
}

export function CoreValues({ values }: CoreValuesProps) {
  return (
    <motion.div
      className="bg-gradient-to-br from-emerald-400 to-teal-400 rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 border-4 border-emerald-500"
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.7 }}
      whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(52,211,153,0.3)' }}
    >
      <h2 className="text-2xl sm:text-3xl font-black text-white mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
        <span className="text-3xl sm:text-4xl">⭐</span> Core Values
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {values.map((value, idx) => (
          <motion.div
            key={idx}
            className="bg-white/90 rounded-xl p-3 sm:p-4 border-2 border-emerald-600 cursor-pointer"
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,1)' }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="font-bold text-emerald-800 text-sm sm:text-base">{value.text}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
