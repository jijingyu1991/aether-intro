import { motion } from 'framer-motion';

interface HeroProps {
  title: string;
  subtitle: string;
  description: string;
}

export function Hero({ title, subtitle, description }: HeroProps) {
  return (
    <motion.div
      className="text-center space-y-4 sm:space-y-6 bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-10 border-4 border-yellow-400"
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(250,204,21,0.4)' }}
    >
      <motion.div
        className="inline-block bg-gradient-to-r from-yellow-300 to-amber-400 rounded-full px-4 sm:px-6 py-2 border-2 border-yellow-500 shadow-lg"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-xs sm:text-sm font-bold text-amber-900 tracking-wide">✨ PROFESSIONAL AI ASSISTANT ✨</span>
      </motion.div>
      <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 tracking-tight">
        {title}
      </h1>
      <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-indigo-700">
        {subtitle}
      </p>
      <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
