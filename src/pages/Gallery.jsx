function Gallery() {
  const images = [
    {
      title: "132/33 KV Substation",
      img: "https://images.unsplash.com/photo-1581091215367-59ab6c1c2c86",
    },
    {
      title: "HT/LT Panel Installation",
      img: "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
    },
    {
      title: "Transmission Yard",
      img: "https://images.unsplash.com/photo-1597008641621-6e14b1c6c77d",
    },
    {
      title: "Industrial Electrical Work",
      img: "https://images.unsplash.com/photo-1581092160607-ee67a1c7d4d1",
    },
    {
      title: "Power Distribution",
      img: "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3",
    },
    {
      title: "Site Inspection",
      img: "https://images.unsplash.com/photo-1604085572496-8f2edb6c3b7a",
    },
  ]

  return (
    <div>

      {/* HEADER */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-2">Gallery</h1>
          <p className="text-gray-300">
            Our Project Execution & Site Work
          </p>
        </div>
      </section>

      {/* IMAGE GRID */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {images.map((item, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-lg shadow-lg"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="bg-white p-4">
                <h3 className="font-semibold text-gray-800">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Gallery
