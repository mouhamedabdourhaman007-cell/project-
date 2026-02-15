import { useState } from "react"
import { pricing } from "../data/siteData"

function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="py-20 text-center">
      <h2 className="text-3xl font-bold mb-6">Pricing</h2>

      <button
        onClick={() => setYearly(!yearly)}
        className="mb-6 bg-black text-white px-4 py-2 rounded"
      >
        Toggle {yearly ? "Monthly" : "Yearly"}
      </button>

      <div className="grid md:grid-cols-3 gap-6 px-6">
        {pricing.map(plan => (
          <div
            key={plan.name}
            className={`p-6 rounded-lg shadow-lg ${
              plan.featured ? "border-4 border-purple-500" : ""
            }`}
          >
            <h3 className="text-xl font-bold">{plan.name}</h3>
            <p className="text-2xl">
              ${yearly ? plan.price * 10 : plan.price}
            </p>
            <ul className="my-4">
              {plan.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <button className="bg-purple-500 text-white px-4 py-2 rounded">
              Choose
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Pricing