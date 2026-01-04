function Projects() {
  const projects = [
    {
      client: "MSETCL",
      location: "Yavatmal MIDC",
      work: "132/33 KV Substation",
      value: "₹8.75 Crore",
    },
    {
      client: "MSETCL",
      location: "Nandurbar",
      work: "132/33 KV Substation",
      value: "₹4.45 Crore",
    },
    {
      client: "Industrial Client",
      location: "Pune MIDC",
      work: "HT/LT Industrial Electrification",
      value: "₹2+ Crore",
    },
    {
      client: "Commercial Complex",
      location: "Pune",
      work: "MEP & HVAC Electrical Works",
      value: "₹1+ Crore",
    },
  ]

  return (
    <div>

      {/* PAGE HEADER */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-2">Our Projects</h1>
          <p className="text-gray-300">
            Major Electrical Projects Executed Successfully
          </p>
        </div>
      </section>

      {/* PROJECTS GRID */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="border rounded-lg p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">
                {project.work}
              </h3>
              <p className="text-gray-600">
                <strong>Client:</strong> {project.client}
              </p>
              <p className="text-gray-600">
                <strong>Location:</strong> {project.location}
              </p>
              <p className="text-gray-600 mt-2">
                <strong>Project Value:</strong> {project.value}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Projects
