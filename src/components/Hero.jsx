function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center bg-gradient-to-br from-[#0f0f0f] via-[#111827] to-[#0f172a]">
      <h1 className="text-5xl md:text-6xl font-bold leading-tight">Build the Future<span className="text-indigo-500"> with Tech SPA</span></h1>
      <p className="mb-6 text-gray-400 max-w-2xl mx-auto">Modern React + Vite + Tailwind</p>
      <div className="mt-8 flex gap-4 justify-center gap-4">
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">Get Started</button>
        <button className="text-white border border-white/20 px-6 py-3 rounded-lg hover:border-white/5 transition">Learn More</button>
      </div>
    </section>
  )
}

export default Hero