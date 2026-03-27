import { motion } from 'framer-motion';
import { TechStackItem } from '@/types/aether';

interface TechStackProps {
  items: TechStackItem[];
}

export function TechStack({ items }: TechStackProps) {
  return (
    <motion.div
      className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 border-4 border-indigo-400"
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.8 }}
      whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(129,140,248,0.4)' }}
    >
      <h2 className="text-2xl sm:text-3xl font-black text-indigo-700 mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
        <span className="text-3xl sm:text-4xl">🔧</span> Tech Stack
      </h2>
      <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
        {items.map((item) => (
          <motion.span
            key={item.name}
            className={`bg-gradient-to-r ${item.gradient} text-white px-4 sm:px-5 py-2 rounded-full font-bold shadow-lg border-2 ${item.borderColor} text-sm sm:text-base cursor-pointer`}
            whileHover={{ scale: 1.1, boxShadow: `0 10px 30px ${item.shadowColor}` }}
            whileTap={{ scale: 0.95 }}
          >
            {item.name}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
