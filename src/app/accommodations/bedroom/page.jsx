"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaCheckCircle } from "react-icons/fa";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import Loader from "../../components/Loader";
import { useEffect, useState } from "react";

export default function RoomDetailPage() {
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2000); // Simulated loader
        return () => clearTimeout(timer);
    }, []);
    const images = [
        "https://images.unsplash.com/photo-1600585154084-3b1b515d1d4c?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1600585154207-3ccf33c213f3?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1600585154337-2f6b29f2c012?auto=format&fit=crop&w=1400&q=80",
    ];
    return (

        <>
            {isLoading && <Loader />}
            {!isLoading && (
                <>
                    <Header />
                    <main className="bg-[#fdfcfb] text-[#333]">
                        {/* Hero Image */}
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

                        {/* Content */}
                        <section className="px-6 md:px-20 py-12 grid md:grid-cols-3 gap-10">
                            {/* Left Content */}
                            <div className="md:col-span-2 space-y-8">
                                <section className="relative w-full h-[450px]">
                                    <Swiper
                                        modules={[Navigation, Pagination]}
                                        navigation
                                        pagination={{ clickable: true }}
                                        loop
                                        className="w-full h-full"
                                    >
                                        {images.map((src, i) => (
                                            <SwiperSlide key={i}>
                                                <img
                                                    src={src}
                                                    alt={`Room ${i + 1}`}
                                                    className="w-full h-full object-cover"
                                                />
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>

                                    <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4 bg-black/30">
                                        <h1 className="text-5xl font-serif font-light italic">ROOMS & SUITES</h1>
                                        <p className="mt-3 text-lg max-w-2xl">
                                            Discover our story, legacy, and what makes your stay unforgettable.
                                        </p>
                                    </div>
                                </section>
                                <div>
                                    <p className="text-sm uppercase text-[#B6986C] font-medium">Luxury Room</p>
                                    <h2 className="text-3xl font-serif mb-4">Deluxe Family Rooms</h2>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Spaciously presented deluxe room offers comfort and stylish decor in a relaxing mood. Includes king-sized beds,
                                        free WiFi, daily breakfast, and views of the city skyline. Experience elegant hospitality with modern design
                                        that balances luxury and comfort.
                                    </p>
                                </div>

                                {/* Check-in / Check-out */}
                                <div className="grid md:grid-cols-2 gap-6 border-y py-6">
                                    <div>
                                        <h4 className="font-semibold text-lg mb-1">Check In</h4>
                                        <p className="text-sm text-gray-600">From 12:00 PM - 10:00 PM</p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-lg mb-1">Check Out</h4>
                                        <p className="text-sm text-gray-600">Until 11:00 AM</p>
                                    </div>
                                </div>

                                {/* House Rules */}
                                <div>
                                    <h3 className="font-semibold text-lg mb-2">House Rules</h3>
                                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                        <li>Pets are not allowed</li>
                                        <li>No parties/events allowed</li>
                                        <li>Quiet hours are from 10:00 PM to 7:00 AM</li>
                                        <li>Smoking is not allowed</li>
                                    </ul>
                                </div>

                                {/* Children & Extra Bed */}
                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Children & Extra Beds</h3>
                                    <p className="text-sm text-gray-600">
                                        Children of all ages are welcome. Cots and extra beds are subject to availability and additional charges.
                                    </p>
                                </div>
                            </div>

                            {/* Right Sidebar */}
                            <div className="space-y-8">
                                {/* Booking Box */}
                                <div className="border p-6 rounded-lg shadow-sm bg-white space-y-4">
                                    <h4 className="text-lg font-semibold mb-2">Booking</h4>
                                    <div className="space-y-3 text-sm">
                                        <div className="flex justify-between">
                                            <span>Check-in:</span>
                                            <span className="text-[#B6986C]">Jul 21, 2025</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Check-out:</span>
                                            <span className="text-[#B6986C]">Jul 23, 2025</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Adults:</span>
                                            <span>02</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Children:</span>
                                            <span>01</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Rooms:</span>
                                            <span>01</span>
                                        </div>
                                    </div>
                                    <button className="w-full bg-[#B6986C] text-white py-2 rounded hover:bg-[#a4865e] transition">
                                        Confirm Booking
                                    </button>
                                </div>

                                {/* Amenities */}
                                <div className="border p-6 rounded-lg shadow-sm bg-white space-y-3">
                                    <h4 className="text-lg font-semibold mb-3">Amenities</h4>
                                    {[
                                        "Free WiFi",
                                        "Swimming Pool",
                                        "Restaurant & Bar",
                                        "Room Service",
                                        "Air Conditioning",
                                        "Flat Screen TV",
                                    ].map((amenity, i) => (
                                        <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                                            <FaCheckCircle className="text-[#B6986C]" />
                                            <span>{amenity}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    </main>
                    <Footer />
                </>
            )}
        </>
    );
}
