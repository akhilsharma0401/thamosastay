"use client";

import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaMapMarkerAlt, FaPlaneDeparture, FaShoppingCart } from "react-icons/fa";
import { useEffect, useState } from "react";
import Loader from "../components/Loader";

export default function NearbyPlacesPage() {
  const [isLoading, setIsLoading] = useState(true);
      useEffect(() => {
              const timer = setTimeout(() => setIsLoading(false), 2000); // Simulated loader
              return () => clearTimeout(timer);
          }, []);
  return (
    <>
                {isLoading && <Loader />}
                {!isLoading && (
                    <>
      <Header />
      <main className="bg-white text-gray-800">
        {/* Hero Banner */}
        <section className="relative h-[75vh] w-full">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80"
            alt="Explore Nearby"
            layout="fill"
            objectFit="cover"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
            <h1 className="text-5xl font-bold tracking-tight mb-3 font-serif">Nearby Attractions</h1>
            <p className="max-w-xl text-sm md:text-lg">
              Discover Jaipur’s vibrant charm just steps from your stay at Thamosa.
            </p>
          </div>
        </section>

        <section className="py-20 px-6 md:px-32 text-center bg-[#FFF9F2]">
          <h2 className="text-5xl font-bold text-[#B6986C] mb-6 font-serif">Dear Guests</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-base leading-relaxed">
            At Thamosa Hospitality, we believe in warm welcomes and lasting memories. Enjoy modern comfort, peaceful vibes,
            and a genuine touch of home while exploring the heritage and colors of Jaipur.
          </p>
        </section>



        {/* Attractions Grid */}
        <section className="bg-white py-20 px-6 md:px-20">
          <h2 className="text-3xl font-serif font-bold text-center text-[#B6986C] mb-12">Top Spots Nearby</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[{
              title: "Jhalana Leopard Safari",
              img: "https://www.jhalanasafaribooking.com/wp-content/uploads/2022/04/jhalana-leopard.jpeg",
              desc: "Jhalana leopard safari is the perfect place for wildlife lovers and safari enthusiasts. With so many leopards living in this small area, they are quite easy to spot during the safari."
            }, {
              title: "Kulish Biodiversity Park",
              img: "https://jaipurthrumylens.com/wp-content/uploads/2023/01/kapoor-chandra-kulish-smriti-van-rajasthan-patrika-jaipur.jpg?w=640",
              desc: "Kulish Smriti Van is famous for its dense vegetation, nature trails and bird watching. It is also a hub for Yoga & other activities. The park is a must visit for its greenery and the beauty of flora and fauna."
            }, {
              title: "Jawahar Kala Kendra",
              img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRIrLRnHoEJ4cOcq2-M-FoNL_jk3VMBIg-6Q&s",
              desc: "  A multifaceted arts center & cafe with exhibition galleries in a unique building. JKK is focused on the preservation & promotion of the various genres of Indian art & culture; it further embellishes the visual & cultural heritage of Jaipur."
            }].map((item, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
                <div className="h-56 w-full relative">
                  <img
                    src={item.img}
                    alt={item.title}
                    
                    className="rounded-t-xl w-full h-56"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#333] my-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Food & Shopping Parallax */}
        <section className="relative h-[350px] w-full bg-fixed">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80"
            alt="Shopping & Food"
            layout="fill"
            objectFit="cover"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 flex flex-col justify-center items-center text-white px-4 text-center">
            <h2 className="text-3xl font-semibold font-serif mb-2">Eat. Shop. Repeat.</h2>
            <p className="max-w-md text-sm">
              From high-end malls to street food – Jaipur’s vibrant life is at your doorstep.
            </p>
          </div>
        </section>

        {/* Location Highlights with Icons */}
        <section className="py-20 px-6 md:px-20 bg-[#FCF7F0]">
          <h2 className="text-4xl font-bold text-center text-[#B6986C] mb-14 font-serif">📍 Perfectly Positioned</h2>
          <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto text-gray-700">
            {[{
              text: "400m from Patrika Gate, Malviya Nagar, Jaipur",
              Icon: FaMapMarkerAlt
            }, {
              text: "Within 3km of Jaipur Airport, Station & Jhalana Safari",
              Icon: FaPlaneDeparture
            }, {
              text: "Hospitals, cafes & malls nearby",
              Icon: FaShoppingCart
            }].map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 p-8 shadow-lg hover:shadow-2xl transition duration-300 flex flex-col items-center text-center">
                <div className="bg-[#B6986C]/10 p-4 rounded-full">
                  <item.Icon className="w-10 h-10 text-[#B6986C]" />
                </div>
                <p className="mt-6 font-medium text-base leading-snug">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
     </>
            )}
        </>
  );
}
