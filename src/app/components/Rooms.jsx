const rooms = [
  {
    title: "Premier King",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "A luxurious king-sized room offering modern comfort."
  },
  {
    title: "Deluxe King",
    img: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Perfect for couples, with a blend of elegance and coziness."
  },
  {
    title: "Pool House Suite",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Enjoy direct access to a private pool and open spaces."
  },
  {
    title: "Outdoor Garden",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Connect with nature and relax in a serene environment."
  },
  {
    title: "Deluxe Queen",
    img: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "A spacious queen-sized room with stylish interiors."
  }
];

export default function Rooms() {
  return (
    <section className="py-16 bg-cream text-center bg-[#f9f0e3]">
      <h3 className="text-3xl font-semibold mb-10">
        Five unique rooms <span className="font-light">luxuriously curated for your comfort</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {rooms.map((room, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 hover:shadow-xl transition duration-300"
          >
            <div className="overflow-hidden">
              <img
                src={room.img}
                alt={room.title}
                className="w-full h-56 object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              <h4 className="text-xl font-semibold text-gray-800">{room.title}</h4>
              <p className="text-gray-600 text-sm mt-2">{room.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
