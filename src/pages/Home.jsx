import { Link } from "react-router-dom"

function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            End-to-End Electrical Contracting Solutions
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Industrial • Commercial • Residential Projects
          </p>

          <div className="flex justify-center gap-4">
            <Link
              to="/contact"
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded text-white font-semibold"
            >
              Get a Quote
            </Link>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              className="border border-white px-6 py-3 rounded font-semibold hover:bg-white hover:text-black"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <h2 className="text-3xl font-bold text-red-600">30+</h2>
            <p>Years Experience</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-red-600">500+</h2>
            <p>Projects Completed</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-red-600">100+</h2>
            <p>Trusted Clients</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-red-600">24x7</h2>
            <p>Support</p>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">
            Our Core Services
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Industrial Electrification",
              "HT / LT Lines",
              "Substation & Switching",
              "HVAC & MEP Projects",
              "DG Sets & Panels",
              "Fire Fighting Systems",
            ].map((service, index) => (
              <div
                key={index}
                className="border rounded-lg p-6 hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold mb-2">
                  {service}
                </h3>
                <p className="text-gray-600">
                  Reliable, safe and scalable electrical solutions delivered by experts.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-red-600 text-white py-12 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Looking for a Reliable Electrical Contractor?
        </h2>
        <Link
          to="/contact"
          className="inline-block bg-white text-red-600 px-6 py-3 rounded font-semibold"
        >
          Contact Us Today
        </Link>
      </section>

    </div>
  )
}

export default Home
