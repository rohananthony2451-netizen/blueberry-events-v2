export default function Gallery() {
  const photos = [
    "/gallery/1.jpg",
    "/gallery/2.jpg",
    "/gallery/3.jpg",
    "/gallery/4.jpg",
    "/gallery/5.jpg",
    "/gallery/6.jpg",
  ];

  return (
    <section
      id="gallery"
      className="py-24 bg-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6">

       <h2 className="text-5xl font-bold text-center text-[#0F4C81] mb-4">
          Wedding Gallery
        </h2>

        <div className="rounded-3xl
        overflow-hidden
        shadow-lg
        hover:scale-105
        hover:shadow-2xl
        transition-all
        duration-300
        ">

          {photos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt="gallery"
              className="w-full h-80 object-cover rounded-2xl shadow-lg hover:scale-105 transition duration-300"
            />
          ))}

        </div>

      </div>
    </section>
  );
}