import { features } from "../data/siteData"

function FeatureGrid() {
  return (
    <section id="features" className="py-20 text-center">
      <h2 className="text-3xl font-bold mb-10">Features</h2>

      <div className="grid md:grid-cols-3 gap-6 px-6">
        {features.map((feature, index) => (
          <div key={index} className="p-6 shadow-lg rounded-lg hover:scale-105 transition">
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="font-bold">{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FeatureGrid