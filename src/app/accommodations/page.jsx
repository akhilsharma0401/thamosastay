"use client";
import Image from "next/image";
import Link from "next/link";
import { FaBed, FaStar } from "react-icons/fa";
import Loader from "../components/Loader";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";

export default function RoomsPage() {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading && <Loader />}
      {!isLoading && (
        <>
          <Header />
          <main className="bg-[#FAF9F7] text-gray-800">
            {/* Hero Section */}
            <section className="relative h-[500px] w-full">
              <img
                src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=80"
                alt="Hotel Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
                <h1 className="text-5xl font-serif font-light italic">ROOMS & SUITES</h1>
                <p className="mt-3 text-lg max-w-2xl">
                  Discover our story, legacy, and what makes your stay unforgettable.
                </p>
              </div>
            </section>

            {/* Title */}
            <section className="text-center py-16">
              <h1 className="text-3xl font-serif uppercase tracking-wide mb-2 text-[#B6986C]">
                Royella’s Rooms & Suites
              </h1>
              <p className="text-gray-500 text-sm">
                Explore our premium selection of luxury rooms designed to impress.
              </p>
            </section>

            {/* Rooms */}
            <section className="px-6 md:px-20 pb-16">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Room 1 */}
                <RoomCard
                  image="https://images.unsplash.com/photo-1600585154084-3b1b515d1d4c"
                  price="$450"
                  label="LUXURY ROOM"
                  title="Deluxe Family Rooms"
                  size="1500 SQ.FT/Rooms"
                  bed="2 King Bed"
                  rating={5}
                   slug="bedroom"
                />
                {/* Room 2 */}
                <RoomCard
                  image="https://images.unsplash.com/photo-1600585154207-3ccf33c213f3"
                  price="₹5,999"
                  label="LUXURY ROOM"
                  title="Double Suite Room"
                  size="1500 SQ.FT/Rooms"
                  bed="1 King Bed"
                  rating={4}
                   slug="bedroom"
                />
                {/* Room 3 */}
                <RoomCard
                  image="https://images.unsplash.com/photo-1600585154337-2f6b29f2c012"
                  price="₹6,500"
                  label="LUXURY ROOM"
                  title="Superior Bed Room"
                  size="1500 SQ.FT/Rooms"
                  bed="1 King + Sofa"
                  rating={4}
                   slug="bedroom"
                />
                {/* Room 4 */}
                <RoomCard
                  image="https://images.unsplash.com/photo-1600585154603-98b1b1c93b8a"
                  price="₹7,200"
                  label="LUXURY ROOM"
                  title="Junior Suite Room"
                  size="1500 SQ.FT/Rooms"
                  bed="2 Queen Beds"
                  rating={5}
                   slug="bedroom"
                />
                {/* Room 5 */}
                <RoomCard
                  image="https://images.unsplash.com/photo-1600585154720-faa3083b4af0"
                  price="₹7,999"
                  label="LUXURY ROOM"
                  title="Family Suite Room"
                  size="1500 SQ.FT/Rooms"
                  bed="3 Beds"
                  rating={4}
                  slug="bedroom"
                />
                {/* Room 6 */}
                <RoomCard
                  image="https://images.unsplash.com/photo-1600585154306-4c7c340db602"
                  price="₹8,400"
                  label="LUXURY ROOM"
                  title="Beautiful Family Room"
                  size="1500 SQ.FT/Rooms"
                  bed="2 King Beds + Sofa"
                  rating={5}
                  slug="bedroom"
                />
              </div>
            </section>

            {/* Amenities */}
            <section className="bg-white py-20 px-6 md:px-20 text-center">
              <h2 className="text-2xl font-serif mb-6 text-[#B6986C]">Luxury Amenities</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-gray-600 text-sm">
                {[
                  { src: "/icons/spa.png", alt: "Spa", label: "Spa & Wellness" },
                  { src: "/icons/pool.png", alt: "Pool", label: "Infinity Pool" },
                  { src: "/icons/food.png", alt: "Food", label: "Fine Dining" },
                  { src: "/icons/gym.png", alt: "Gym", label: "Fitness Center" },
                ].map((item, i) => (
                  <div key={i}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={40}
                      height={40}
                      className="mx-auto mb-2"
                    />
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA */}
            <section className="py-16 px-6 md:px-20 bg-[#B6986C] text-white text-center">
              <h2 className="text-3xl font-serif mb-4">Book Your Stay Today</h2>
              <p className="max-w-xl mx-auto mb-6 text-sm">
                Experience the charm and comfort of our luxurious rooms. Make your next trip
                memorable with Royella.
              </p>
              <Link href="/contactus">
                <button className="bg-white text-[#B6986C] font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition">
                  Contact Us
                </button>
              </Link>
            </section>
          </main>
          <Footer />
        </>
      )}
    </>
  );
}

// Reusable RoomCard Component
function RoomCard({ image, price, label, title, size, bed, rating,slug }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden transition-all duration-300">
      <div className="relative w-full h-[230px] group">
  <img src={image} alt={title} className="w-full h-full object-cover" />

  <span className="absolute top-2 right-2 bg-[#B6986C] text-white text-xs px-3 py-1 rounded">
    {price} <span className="text-[10px]">| Night</span>
  </span>

  <Link href={`/accommodations/${slug}`}>
    <button className="absolute bottom-0 left-0 bg-[#B6986C] text-white text-sm px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      View Details →
    </button>
  </Link>
</div>

      <div className="p-5">
        <p className="text-[11px] uppercase text-gray-500 tracking-wide mb-1">{label}</p>
        <h3 className="text-lg font-serif text-[#333]">{title}</h3>
        <p className="text-[13px] text-gray-500 mb-2">{size}</p>
        <div className="flex items-center justify-between text-sm mt-4">
          <div className="flex items-center gap-1 text-gray-700">
            <FaBed className="text-gray-500 text-base" />
            <span>{bed}</span>
          </div>
          <div className="flex gap-[2px] text-[#B6986C]">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar key={i} className={i < rating ? "text-[#B6986C]" : "text-gray-300"} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
