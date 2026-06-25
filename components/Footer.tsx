export default function Footer() {
  return (
    <footer className="bg-[#0B1623] text-white py-16">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-3xl font-bold">
              THE BLUEBERRY
            </h2>

            <p className="text-[#D4AF37] mt-2">
              Weddings • Events • Entertainment
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">
              Services
            </h3>

            <ul className="space-y-2">
              <li>Wedding Planning</li>
              <li>Destination Weddings</li>
              <li>Corporate Events</li>
              <li>Decoration</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">
              Contact
            </h3>

            <p>+91 9131124811</p>
            <p>+91 7470638050</p>
            <p>theblueberryevent95@gmail.com</p>
          </div>

        </div>

        <hr className="my-10 border-gray-700" />

        <p className="text-center text-gray-400">
          © 2026 The Blueberry Events. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}