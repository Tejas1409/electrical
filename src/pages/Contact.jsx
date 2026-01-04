import { useState } from "react"

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const whatsappNumber = "919999999999" // 🔴 replace later

    const text = `New Electrical Enquiry:%0A
Name: ${form.name}%0A
Phone: ${form.phone}%0A
Email: ${form.email}%0A
Message: ${form.message}`

    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank")
  }

  return (
    <div>

      {/* HEADER */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
          <p className="text-gray-300">
            Get in Touch for Electrical Contracting Services
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10">

          {/* CONTACT INFO */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              Office Address
            </h2>
            <p className="text-gray-600 mb-2">
              Electrical Contractor Company
            </p>
            <p className="text-gray-600 mb-2">
              Pune, Maharashtra
            </p>
            <p className="text-gray-600 mb-2">
              📞 +91 99999 99999
            </p>
            <p className="text-gray-600">
              ✉️ info@electricalcontractor.com
            </p>
          </div>

          {/* CONTACT FORM */}
          <form
            onSubmit={handleSubmit}
            className="border rounded-lg p-6 space-y-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <textarea
              name="message"
              placeholder="Your Requirement"
              rows="4"
              required
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <button
              type="submit"
              className="bg-red-600 text-white px-6 py-3 rounded hover:bg-red-700"
            >
              Send Enquiry on WhatsApp
            </button>
          </form>

        </div>
      </section>

    </div>
  )
}

export default Contact
