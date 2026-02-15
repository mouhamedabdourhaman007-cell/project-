function Hero() {
  return (
    <section id="hero" className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-purple-500 to-blue-500 text-white text-center">
      <h1 className="text-5xl font-bold mb-4">Build the Future </h1>
      <p className="mb-6">Modern React + Vite + Tailwind</p>
      <div className="flex gap-4">
        <button className="bg-white text-black px-4 py-2 rounded">Get Started</button>
        <button className="border px-4 py-2 rounded">Learn More</button>
      </div>
    </section>
  )
}

export default Hero