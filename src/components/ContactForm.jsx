import { useState } from "react"

function ContactForm() {
  const [form, setForm] = useState({ email: "", message: "" })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.email.includes("@") && form.message.length > 2) {
      setTimeout(() => setSent(true), 1000)
    }
  }

  return (
    <section id="contact" className="py-20 text-center">
      <h2 className="text-3xl font-bold mb-6">Contact</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md mx-auto">
        <input
          type="email"
          placeholder="Email"
          className="border p-2"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <textarea
          placeholder="Message"
          className="border p-2"
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />

        <button className="bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700 transition">
          Submit
        </button>

        {sent && <p className="text-green-500">Message sent ✅</p>}
      </form>
    </section>
  )
}

export default ContactForm