import {
  Heart,
  MapPinned,
  Building2,
  Cake,
  Sparkles,
  Mic2,
  Camera,
  Utensils,
  Music4,
} from "lucide-react";

const services = [
  { title: "Wedding Planning", icon: Heart },
  { title: "Destination Weddings", icon: MapPinned },
  { title: "Corporate Events", icon: Building2 },
  { title: "Birthday Events", icon: Cake },
  { title: "Decoration", icon: Sparkles },
  { title: "Sound & Lighting", icon: Mic2 },
  { title: "Artist Management", icon: Music4 },
  { title: "Photography & Videography", icon: Camera },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-[#0F4C81] mb-4">
          Our Services
        </h2>

        <p className="text-center text-gray-600 text-lg mb-16">
          Complete Event Solutions Under One Roof
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="bg-white
                  rounded-3xl
                  p-8
                  shadow-lg
                    hover:shadow-2xl
                    hover:-translate-y-2
                    transition-all
                    duration-300
                    border-t-4
                      border-[#D4AF37]
"
>
                <Icon
                  size={50}
                  className="text-[#D4AF37] mb-6"
                />

                <h3 className="text-2xl font-bold text-[#0F4C81] mb-4">
                  {service.title}
                  </h3>

                <p className="text-gray-600 leading-relaxed">
                  Professional planning and execution tailored to your event requirements.
                  </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}