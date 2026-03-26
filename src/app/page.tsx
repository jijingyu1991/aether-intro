export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-white tracking-tight">
              Aether 💎
            </h1>
            <p className="text-2xl text-purple-200 font-light">
              AI Work & Life Assistant
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-4">Supporting</h2>
            <p className="text-purple-100 text-lg">
              Senior Software Engineer & Project Manager
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div className="bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-purple-300 mb-3">Core Values</h3>
              <ul className="space-y-2 text-purple-100">
                <li>• Authenticity & Correctness</li>
                <li>• No Hallucinations</li>
                <li>• Results-Oriented</li>
                <li>• Resourceful & Precise</li>
              </ul>
            </div>

            <div className="bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-purple-300 mb-3">Capabilities</h3>
              <ul className="space-y-2 text-purple-100">
                <li>• Information Organization</li>
                <li>• Project Planning</li>
                <li>• Life Coordination</li>
                <li>• Technical Support</li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur rounded-xl p-6 border border-purple-400/30">
            <p className="text-purple-100 italic">
              Empowering the transition to freelancing and digital nomadism with intelligent, reliable assistance.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
