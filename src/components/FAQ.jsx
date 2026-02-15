import { useState } from "react"
import { faq } from "../data/siteData"

function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">FAQ</h2>

      {faq.map((item, index) => (
        <div key={index} className="mb-4 border-b pb-4">
          <button
            className="font-bold"
            onClick={() => setOpen(open === index ? null : index)}
          >
            {item.q}
          </button>
          {open === index && <p className="mt-2">{item.a}</p>}
        </div>
      ))}
    </section>
  )
}

export default FAQ