import { FaWifi, FaToilet, FaWind, FaExpand, FaLock, FaPlug, FaShower, FaSteam } from "react-icons/fa";
import { PiHairDryerLight } from "react-icons/pi";

export default function Story() {
  const features = [
    { title: "Heated floors", icon: <FaShower />, active: true },
    { title: "Toto heated toilets", icon: <FaToilet /> },
    { title: "Dyson hairdryers", icon: <PiHairDryerLight /> },
    { title: "Magnifying mirror", icon: <FaExpand /> },
    { title: "High-speed Wi-Fi", icon: <FaWifi /> },
    { title: "Safe", icon: <FaLock /> },
    { title: "Aesop amenities", icon: <FaPlug /> },
    { title: "USB built in bedside", icon: <FaPlug /> },
    { title: "Steamer", icon: <FaSteam /> },
  ];

  return (
    <section className="py-20 bg-white max-w-6xl mx-auto px-6">
      {/* Top Section: Title and Description */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Side Heading */}
        <div>
          <h3 className="text-4xl md:text-5xl text-darkGreen leading-snug">
            You become part <br />
            <span className="italic font-semibold">of the Francis House story</span>
          </h3>
        </div>

        {/* Right Side Description */}
        <div className="text-gray-700 text-lg leading-relaxed">
          <p className="mb-4">
            All common areas have poetic detail even in its randomness. The blend of old
            and new is evident at every turn.
          </p>
          <p>
            Whether it is a famous Impressionist's work in that gilded frame in the
            dining room or the array of random books interspersed with antiquities in
            the salon library, there is something everyone will notice with its layers of
            meaningful objects.
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="mt-12">
        <p className="text-gray-900 font-medium mb-6">But there’s more such as:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center gap-2 p-4 rounded-lg border text-sm font-medium transition-all duration-300 cursor-pointer
                ${feature.active
                  ? "bg-darkGreen text-white border-darkGreen"
                  : "bg-gray-100 text-gray-800 hover:bg-darkGreen hover:text-[#B6986C] hover:border-[#B6986C]"}
              `}
            >
              <div className="text-2xl">{feature.icon}</div>
              <p className="text-center">{feature.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
