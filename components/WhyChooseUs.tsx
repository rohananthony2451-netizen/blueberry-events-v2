export default function WhyChooseUs() {
  const reasons = [
    "Personalized Wedding Planning",
    "Luxury Event Experience",
    "Trusted Vendor Network",
    "Creative Decoration Concepts",
    "Professional Event Team",
    "End-to-End Management",
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-[#0F4C81] mb-4">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-[#083B6B] text-white p-8 rounded-xl text-center"
            >
              ✔ {reason}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}