function Careers() {
  return (
    <div>

      {/* PAGE HEADER */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-2">Careers</h1>
          <p className="text-gray-300">
            Join Our Growing Electrical Contracting Team
          </p>
        </div>
      </section>

      {/* CAREER CONTENT */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">

          <h2 className="text-2xl font-bold mb-6">
            Current Openings
          </h2>

          <div className="space-y-6">

            {/* JOB CARD */}
            <div className="border rounded-lg p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">
                Electrical Engineer
              </h3>
              <p className="text-gray-600 mb-2">
                Experience: 2–5 Years
              </p>
              <p className="text-gray-600 mb-4">
                Industrial electrical projects, site execution, supervision.
              </p>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                className="inline-block bg-red-600 text-white px-4 py-2 rounded"
              >
                Apply via WhatsApp
              </a>
            </div>

            {/* JOB CARD */}
            <div className="border rounded-lg p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">
                Site Supervisor
              </h3>
              <p className="text-gray-600 mb-2">
                Experience: 3+ Years
              </p>
              <p className="text-gray-600 mb-4">
                HT/LT electrical site supervision and safety compliance.
              </p>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                className="inline-block bg-red-600 text-white px-4 py-2 rounded"
              >
                Apply via WhatsApp
              </a>
            </div>

            {/* JOB CARD */}
            <div className="border rounded-lg p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">
                Electrician
              </h3>
              <p className="text-gray-600 mb-2">
                Experience: 1–3 Years
              </p>
              <p className="text-gray-600 mb-4">
                Industrial and commercial electrical installation works.
              </p>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                className="inline-block bg-red-600 text-white px-4 py-2 rounded"
              >
                Apply via WhatsApp
              </a>
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}

export default Careers
