function Work() {
  const works = [
    {
      client: "MSETCL",
      title: "132/33 KV Substation – Yavatmal MIDC",
      description:
        "Design, supply, civil work, erection, testing and commissioning of 132/33 KV substation including transformers and associated bays.",
      value: "₹8.75 Crore",
    },
    {
      client: "MSETCL",
      title: "132/33 KV Substation – Nandurbar",
      description:
        "Complete execution of 132/33 KV substation including line bays and distribution systems.",
      value: "₹4.45 Crore",
    },
    {
      client: "Industrial Client",
      title: "HT/LT Electrification – Pune MIDC",
      description:
        "Planning and implementation of HT/LT electrical systems for industrial premises.",
      value: "₹2+ Crore",
    },
  ]

  return (
    <div>

      {/* PAGE HEADER */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-2">Our Work</h1>
          <p className="text-gray-300">
            List of Esteemed Clients & Nature of Work Executed
          </p>
        </div>
      </section>

      {/* WORK LIST */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 space-y-6">
          {works.map((item, index) => (
            <div
              key={index}
              className="border rounded-lg p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 mb-2">
                <strong>Client:</strong> {item.client}
              </p>
              <p className="text-gray-600 mb-2">
                {item.description}
              </p>
              <p className="text-gray-800 font-semibold">
                Project Value: {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Work
