function Services() {
  const services = [
    {
      title: "HT / LT Electrical Works",
      desc: "Design, installation and commissioning of HT & LT electrical systems with strict safety compliance.",
    },
    {
      title: "Industrial Electrification",
      desc: "Turnkey industrial electrification solutions for factories and process plants.",
    },
    {
      title: "HVAC & MEP Projects",
      desc: "Complete HVAC and MEP electrical works for commercial and industrial buildings.",
    },
    {
      title: "DG Sets & Power Backup",
      desc: "Installation, testing and synchronization of DG sets and backup power systems.",
    },
    {
      title: "Electrical Panels",
      desc: "LT, HT, PCC, MCC panel installation and testing as per standards.",
    },
    {
      title: "Transmission & Distribution",
      desc: "Overhead lines, substations, power transmission and distribution services.",
    },
    {
      title: "Fire Fighting Systems",
      desc: "Electrical works related to fire detection and fire fighting systems.",
    },
    {
      title: "Substation / Switching Station",
      desc: "Execution of substation and switching station electrical works.",
    },
  ]

  return (
    <div>

      {/* PAGE HEADER */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-2">Our Services</h1>
          <p className="text-gray-300">
            Comprehensive Electrical Contracting Solutions
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="border rounded-lg p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Services
