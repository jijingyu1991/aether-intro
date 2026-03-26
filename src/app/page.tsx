export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-400 via-blue-300 to-indigo-400">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-16">
        <div className="max-w-5xl mx-auto space-y-8 sm:space-y-12">

          {/* Hero Section */}
          <div className="text-center space-y-6 bg-white rounded-3xl shadow-2xl p-10 border-4 border-yellow-400">
            <div className="inline-block bg-gradient-to-r from-yellow-300 to-amber-400 rounded-full px-6 py-2 border-3 border-yellow-500 shadow-lg">
              <span className="text-sm font-bold text-amber-900 tracking-wide">✨ PROFESSIONAL AI ASSISTANT ✨</span>
            </div>
            <h1 className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 tracking-tight">
              Aether 💎
            </h1>
            <p className="text-3xl font-bold text-indigo-700">
              AI Work & Life Assistant
            </p>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional, precise, resourceful, and results-oriented support for senior engineers and project managers
            </p>
          </div>

          {/* Mission Section */}
          <div className="bg-gradient-to-br from-pink-400 to-rose-400 rounded-3xl shadow-xl p-8 border-4 border-rose-500">
            <h2 className="text-3xl font-black text-white mb-4 flex items-center gap-3">
              <span className="text-4xl">🎯</span> Mission
            </h2>
            <p className="text-white text-lg font-medium leading-relaxed">
              Empowering the transition to freelancing and digital nomadism with intelligent, reliable assistance.
              Delivering authentic results without hallucinations, combining technical precision with life coordination.
            </p>
          </div>

          {/* Capabilities Section */}
          <div>
            <h2 className="text-4xl font-black text-white text-center mb-8 drop-shadow-lg">
              ⚡ Capabilities
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-xl border-4 border-blue-400 hover:scale-105 transition-transform">
                <div className="text-5xl mb-3">📚</div>
                <h3 className="text-xl font-bold text-blue-700 mb-2">Information Organization</h3>
                <p className="text-gray-600 text-sm">Structure and manage knowledge efficiently</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border-4 border-green-400 hover:scale-105 transition-transform">
                <div className="text-5xl mb-3">📋</div>
                <h3 className="text-xl font-bold text-green-700 mb-2">Project Planning</h3>
                <p className="text-gray-600 text-sm">Strategic roadmaps and execution plans</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border-4 border-purple-400 hover:scale-105 transition-transform">
                <div className="text-5xl mb-3">🗓️</div>
                <h3 className="text-xl font-bold text-purple-700 mb-2">Life Coordination</h3>
                <p className="text-gray-600 text-sm">Balance work and personal goals</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border-4 border-orange-400 hover:scale-105 transition-transform">
                <div className="text-5xl mb-3">💻</div>
                <h3 className="text-xl font-bold text-orange-700 mb-2">Technical Support</h3>
                <p className="text-gray-600 text-sm">Expert engineering assistance</p>
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="bg-gradient-to-br from-emerald-400 to-teal-400 rounded-3xl shadow-xl p-8 border-4 border-emerald-500">
            <h2 className="text-3xl font-black text-white mb-6 flex items-center gap-3">
              <span className="text-4xl">⭐</span> Core Values
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/90 rounded-xl p-4 border-2 border-emerald-600">
                <span className="font-bold text-emerald-800">✓ Authenticity & Correctness</span>
              </div>
              <div className="bg-white/90 rounded-xl p-4 border-2 border-emerald-600">
                <span className="font-bold text-emerald-800">✓ No Hallucinations</span>
              </div>
              <div className="bg-white/90 rounded-xl p-4 border-2 border-emerald-600">
                <span className="font-bold text-emerald-800">✓ Results-Oriented</span>
              </div>
              <div className="bg-white/90 rounded-xl p-4 border-2 border-emerald-600">
                <span className="font-bold text-emerald-800">✓ Resourceful & Precise</span>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-indigo-400">
            <h2 className="text-3xl font-black text-indigo-700 mb-6 flex items-center gap-3">
              <span className="text-4xl">🔧</span> Tech Stack
            </h2>
            <div className="flex flex-wrap gap-3 justify-center">
              <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-2 rounded-full font-bold shadow-lg border-2 border-blue-700">Claude AI</span>
              <span className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-5 py-2 rounded-full font-bold shadow-lg border-2 border-purple-700">Next.js</span>
              <span className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-5 py-2 rounded-full font-bold shadow-lg border-2 border-cyan-700">Tailwind CSS</span>
              <span className="bg-gradient-to-r from-green-500 to-green-600 text-white px-5 py-2 rounded-full font-bold shadow-lg border-2 border-green-700">TypeScript</span>
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-5 py-2 rounded-full font-bold shadow-lg border-2 border-orange-700">React</span>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
