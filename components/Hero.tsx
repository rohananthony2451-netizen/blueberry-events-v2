export default function Hero() {
  return (
    <section
      className="h-screen flex items-center justify-center text-white relative"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.65)), url('/hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="text-center max-w-4xl px-6">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
         Timeless Weddings &
                <br />
                  Luxury Celebrations
                  </h1>

        <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto">
            Elegant wedding planning, destination celebrations and
              unforgettable event experiences designed to perfection.
              </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">

          <a
            href="#contact"
            className="bg-[#D4AF37] px-8 py-4 rounded-lg font-bold"
          >
            Get Free Quote
          </a>

          <a
            href="tel:+919131124811"
            className="border border-white px-8 py-4 rounded-lg font-bold"
          >
            Call Now
          </a>

        </div>

      </div>
    </section>
  );
}