import { motion } from 'framer-motion';

interface MissionProps {
  title: string;
  description: string;
}

export function Mission({ title, description }: MissionProps) {
  return (
    <motion.div
      className="bg-gradient-to-br from-pink-400 to-rose-400 rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 border-4 border-rose-500"
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(244,63,94,0.3)' }}
    >
      <h2 className="text-2xl sm:text-3xl font-black text-white mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
        <span className="text-3xl sm:text-4xl">🎯</span> {title}
      </h2>
      <p className="text-white text-base sm:text-lg font-medium leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
