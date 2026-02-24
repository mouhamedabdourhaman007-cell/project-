function Hero() {
  return (
    <section
      id="hero"
      className="pt-32 pb-24 bg-gradient-to-br from-[#f0f4ff] via-[#e0e7ff] to-[#d0d7ff]"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 items-center gap-16">

        <div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900">
            Build the Future
            <span className="text-indigo-600">With Tech SPA</span>
          </h1>

          <p className="mt-6 text-gray-600 leading-relaxed max-w-lg">
            Modern React + Vite + Tailwind CSS boilerplate to kickstart your next project. Fast, minimal, and ready for production.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition">
              Start Building
            </button>

            <button className="border border-gray-300 px-6 py-3 rounded-md hover:bg-gray-100 transition">
              Learn More
            </button>
          </div>
        </div>

        <div>
          <div className="rounded-xl overflow-hidden shadow-xl border border-gray-200">
            <img
              src="https://www.sanahotels.com/media/0sejkeya/epic-sana-lisboa-hotel-spa-pool-8.jpg"
              alt="Dashboard preview"
              className="w-full"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;