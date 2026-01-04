function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">

        {/* COMPANY */}
        <div>
          <h3 className="text-xl font-bold text-white mb-3">
            Electrical Contractor
          </h3>
          <p className="text-sm">
            End-to-end electrical contracting solutions for industrial,
            commercial and residential projects.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
            <li>Projects</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">
            Contact
          </h4>
          <p className="text-sm">📍 Pune, Maharashtra</p>
          <p className="text-sm">📞 +91 99999 99999</p>
          <p className="text-sm">✉️ info@electricalcontractor.com</p>
        </div>

      </div>

      <div className="border-t border-slate-700 text-center text-sm py-4">
        © {new Date().getFullYear()} Electrical Contractor. All Rights Reserved.
      </div>
    </footer>
  )
}

export default Footer
