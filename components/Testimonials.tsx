export default function Testimonials() {
  const testimonials = [
    {
      name: "Priya & Rohan",
      text: "The Blueberry made our wedding stress-free and absolutely beautiful.",
    },
    {
      name: "Ankit Sharma",
      text: "Professional team, elegant decoration and flawless execution.",
    },
    {
      name: "Neha Gupta",
      text: "Our guests still talk about the experience and decoration.",
    },
  ];

  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-[#0F4C81] mb-4">
          Client Testimonials
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition"
            >
              <div className="text-yellow-500 text-2xl mb-4">
                ★★★★★
              </div>

              <p className="text-center text-gray-600 text-lg mb-16">
                "{item.text}"
              </p>

              <h4 className="font-bold">
                {item.name}
              </h4>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}