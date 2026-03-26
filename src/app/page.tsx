'use client';
import { motion } from 'framer-motion';
import Sparkles from '@/components/Sparkles';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-400 via-blue-300 to-indigo-400 overflow-hidden">
      <Sparkles />
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-16">
        <motion.div
          className="max-w-5xl mx-auto space-y-8 sm:space-y-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >

          {/* Hero Section */}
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
              Aether 💎
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-indigo-700">
              AI Work & Life Assistant
            </p>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Professional, precise, resourceful, and results-oriented support for senior engineers and project managers
            </p>
          </motion.div>

          {/* Mission Section */}
          <motion.div
            className="bg-gradient-to-br from-pink-400 to-rose-400 rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 border-4 border-rose-500"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(244,63,94,0.3)' }}
          >
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
              <span className="text-3xl sm:text-4xl">🎯</span> Mission
            </h2>
            <p className="text-white text-base sm:text-lg font-medium leading-relaxed">
              Empowering the transition to freelancing and digital nomadism with intelligent, reliable assistance.
              Delivering authentic results without hallucinations, combining technical precision with life coordination.
            </p>
          </motion.div>

          {/* Capabilities Section */}
          <div>
            <motion.h2
              className="text-3xl sm:text-4xl font-black text-white text-center mb-6 sm:mb-8 drop-shadow-lg"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              ⚡ Capabilities
            </motion.h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <motion.div
                className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-xl border-4 border-blue-400 cursor-pointer"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ scale: 1.05, rotateY: 5, boxShadow: '0 0 25px rgba(96,165,250,0.4)' }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-4xl sm:text-5xl mb-3">📚</div>
                <h3 className="text-lg sm:text-xl font-bold text-blue-700 mb-2">Information Organization</h3>
                <p className="text-gray-600 text-sm">Structure and manage knowledge efficiently</p>
              </motion.div>

              <motion.div
                className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-xl border-4 border-green-400 cursor-pointer"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ scale: 1.05, rotateY: 5, boxShadow: '0 0 25px rgba(74,222,128,0.4)' }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-4xl sm:text-5xl mb-3">📋</div>
                <h3 className="text-lg sm:text-xl font-bold text-green-700 mb-2">Project Planning</h3>
                <p className="text-gray-600 text-sm">Strategic roadmaps and execution plans</p>
              </motion.div>

              <motion.div
                className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-xl border-4 border-purple-400 cursor-pointer"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                whileHover={{ scale: 1.05, rotateY: 5, boxShadow: '0 0 25px rgba(192,132,252,0.4)' }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-4xl sm:text-5xl mb-3">🗓️</div>
                <h3 className="text-lg sm:text-xl font-bold text-purple-700 mb-2">Life Coordination</h3>
                <p className="text-gray-600 text-sm">Balance work and personal goals</p>
              </motion.div>

              <motion.div
                className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-xl border-4 border-orange-400 cursor-pointer"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
                whileHover={{ scale: 1.05, rotateY: 5, boxShadow: '0 0 25px rgba(251,146,60,0.4)' }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-4xl sm:text-5xl mb-3">💻</div>
                <h3 className="text-lg sm:text-xl font-bold text-orange-700 mb-2">Technical Support</h3>
                <p className="text-gray-600 text-sm">Expert engineering assistance</p>
              </motion.div>
            </div>
          </div>

          {/* Core Values */}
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
              <motion.div
                className="bg-white/90 rounded-xl p-3 sm:p-4 border-2 border-emerald-600 cursor-pointer"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,1)' }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="font-bold text-emerald-800 text-sm sm:text-base">✓ Authenticity & Correctness</span>
              </motion.div>
              <motion.div
                className="bg-white/90 rounded-xl p-3 sm:p-4 border-2 border-emerald-600 cursor-pointer"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,1)' }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="font-bold text-emerald-800 text-sm sm:text-base">✓ No Hallucinations</span>
              </motion.div>
              <motion.div
                className="bg-white/90 rounded-xl p-3 sm:p-4 border-2 border-emerald-600 cursor-pointer"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,1)' }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="font-bold text-emerald-800 text-sm sm:text-base">✓ Results-Oriented</span>
              </motion.div>
              <motion.div
                className="bg-white/90 rounded-xl p-3 sm:p-4 border-2 border-emerald-600 cursor-pointer"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,1)' }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="font-bold text-emerald-800 text-sm sm:text-base">✓ Resourceful & Precise</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Tech Stack */}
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
              <motion.span
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 sm:px-5 py-2 rounded-full font-bold shadow-lg border-2 border-blue-700 text-sm sm:text-base cursor-pointer"
                whileHover={{ scale: 1.1, boxShadow: '0 10px 30px rgba(59,130,246,0.5)' }}
                whileTap={{ scale: 0.95 }}
              >
                Claude AI
              </motion.span>
              <motion.span
                className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 sm:px-5 py-2 rounded-full font-bold shadow-lg border-2 border-purple-700 text-sm sm:text-base cursor-pointer"
                whileHover={{ scale: 1.1, boxShadow: '0 10px 30px rgba(168,85,247,0.5)' }}
                whileTap={{ scale: 0.95 }}
              >
                Next.js
              </motion.span>
              <motion.span
                className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-4 sm:px-5 py-2 rounded-full font-bold shadow-lg border-2 border-cyan-700 text-sm sm:text-base cursor-pointer"
                whileHover={{ scale: 1.1, boxShadow: '0 10px 30px rgba(6,182,212,0.5)' }}
                whileTap={{ scale: 0.95 }}
              >
                Tailwind CSS
              </motion.span>
              <motion.span
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 sm:px-5 py-2 rounded-full font-bold shadow-lg border-2 border-green-700 text-sm sm:text-base cursor-pointer"
                whileHover={{ scale: 1.1, boxShadow: '0 10px 30px rgba(34,197,94,0.5)' }}
                whileTap={{ scale: 0.95 }}
              >
                TypeScript
              </motion.span>
              <motion.span
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 sm:px-5 py-2 rounded-full font-bold shadow-lg border-2 border-orange-700 text-sm sm:text-base cursor-pointer"
                whileHover={{ scale: 1.1, boxShadow: '0 10px 30px rgba(249,115,22,0.5)' }}
                whileTap={{ scale: 0.95 }}
              >
                React
              </motion.span>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </main>
  );
}
