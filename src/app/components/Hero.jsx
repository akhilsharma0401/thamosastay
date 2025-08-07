export default function Hero() {
  return (
    <section
      className="relative h-screen flex items-center justify-center text-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10">
        <h2 className="text-5xl font-light mb-6">Deserves <span className="font-semibold">a great night!</span></h2>
        <div className="space-x-4">
          <button className="px-6 py-2 border border-white rounded-md hover:bg-white hover:text-black">
            Book Now
          </button>
          <button className="px-6 py-2 border border-white rounded-md hover:bg-white hover:text-black">
            Explore
          </button>
        </div>
      </div>
    </section>
  );
}
