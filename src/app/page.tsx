'use client';
import { motion } from 'framer-motion';
import Sparkles from '@/components/Sparkles';
import { Hero } from '@/components/Hero';
import { Mission } from '@/components/Mission';
import { CapabilityCard } from '@/components/CapabilityCard';
import { CoreValues } from '@/components/CoreValues';
import { TechStack } from '@/components/TechStack';
import { capabilities, coreValues, techStack } from '@/config/content';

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
          <Hero
            title="Aether 💎"
            subtitle="AI Work & Life Assistant"
            description="Context-first autonomous orchestration for senior engineers. Harness Engineering principles powering robust, automated workflows."
          />

          <Mission
            title="Mission"
            description="Empowering the transition to freelancing and digital nomadism with intelligent, reliable assistance. Delivering authentic results without hallucinations, combining technical precision with life coordination."
          />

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
              {capabilities.map((cap, idx) => (
                <CapabilityCard key={cap.title} capability={cap} delay={0.3 + idx * 0.1} />
              ))}
            </div>
          </div>

          <CoreValues values={coreValues} />
          <TechStack items={techStack} />
        </motion.div>
      </div>
    </main>
  );
}
