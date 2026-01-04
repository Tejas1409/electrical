function About() {
  return (
    <div>

      {/* PAGE HEADER */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold">About Us</h1>
          <p className="text-gray-300 mt-2">
            Trusted Electrical Contracting Company
          </p>
        </div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Company Overview</h2>
          <p className="text-gray-600 leading-relaxed">
            We are a professionally managed electrical contracting company
            providing end-to-end solutions for industrial, commercial, and
            residential projects. With decades of experience, we deliver
            reliable, safe, and efficient electrical infrastructure across
            multiple domains.
          </p>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
            <p className="text-gray-600">
              To be a leading electrical contracting company known for quality,
              safety, and innovation across India.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
            <p className="text-gray-600">
              To deliver world-class electrical solutions with a strong focus
              on safety, sustainability, and customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* OUR STRENGTH */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Why Choose Us</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Experienced Technical Team",
              "Strong Safety & Quality Standards",
              "On-Time Project Delivery",
              "Industrial & HT/LT Expertise",
              "Reliable After-Sales Support",
              "Compliance with Electrical Standards",
            ].map((item, index) => (
              <div
                key={index}
                className="border p-6 rounded-lg hover:shadow-lg transition"
              >
                <p className="font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPERATIONS TEAM */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Operations Team</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Our operations team consists of highly qualified engineers,
            supervisors, and technicians who ensure smooth execution of every
            project with strict adherence to safety and quality standards.
          </p>
        </div>
      </section>

    </div>
  )
}

export default About
