"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function About() {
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
                    <main className="bg-white text-gray-800 font-sans">
                        {/* Section 1: Hero */}
                        <section className="relative h-[500px] w-full">
                            <img
                                src="https://fruitbasket.limepack.com/blog/wp-content/uploads/2024/04/stunning-view-of-hotel-emirates.jpg"
                                alt="Hotel Interior"

                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
                                <h1 className="text-5xl font-serif font-light italic">About Us</h1>
                                <p className="mt-3 text-lg max-w-2xl">
                                    Discover our story, legacy, and what makes your stay unforgettable.
                                </p>
                            </div>
                        </section>

                        {/* Section 2: Our Story */}
                        <section className="py-20 px-6 md:px-20 bg-[#FAF9F7]">
                            <div className="grid md:grid-cols-2 gap-12 items-center">
                                <img
                                    src="https://images.unsplash.com/photo-1600585154084-3b1b515d1d4c?auto=format&fit=crop&w=800&q=80"
                                    alt="Luxury Room"
                                    width={600}
                                    height={400}
                                    className="rounded-xl shadow-lg"
                                />
                                <div>
                                    <h2 className="text-3xl font-serif mb-4">Our Story</h2>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Established in the heart of California, our hotel offers an oasis of
                                        luxury and calm. With decades of hospitality expertise, we’ve crafted
                                        spaces where elegance meets comfort—designed to help you unwind, recharge,
                                        and celebrate life’s special moments.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Section 3: Achievements */}
                        <section className="py-20 px-6 md:px-20">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl font-serif mb-2">Why Choose Us</h2>
                                <p className="text-sm text-gray-600 max-w-xl mx-auto">
                                    With 250+ rooms, a 4.9 rating, and an award-winning staff—our reputation speaks for itself.
                                </p>
                            </div>
                            <div className="grid md:grid-cols-3 gap-8 text-center">
                                <div className="p-6 border rounded-xl hover:shadow-lg transition">
                                    <h3 className="text-2xl font-bold text-darkGreen">250+</h3>
                                    <p className="text-sm text-gray-500 mt-2">Luxury Rooms</p>
                                </div>
                                <div className="p-6 border rounded-xl hover:shadow-lg transition">
                                    <h3 className="text-2xl font-bold text-darkGreen">4.9</h3>
                                    <p className="text-sm text-gray-500 mt-2">Customer Ratings</p>
                                </div>
                                <div className="p-6 border rounded-xl hover:shadow-lg transition">
                                    <h3 className="text-2xl font-bold text-darkGreen">Award-Winning</h3>
                                    <p className="text-sm text-gray-500 mt-2">Service & Hospitality</p>
                                </div>
                            </div>
                        </section>

                        {/* Section 4: Team */}
                        <section className="bg-[#F2EEE9] py-20 px-6 md:px-20">
                            <div className="text-center mb-10">
                                <h2 className="text-3xl font-serif mb-2">Meet Our Team</h2>
                                <p className="text-sm text-gray-600">The people behind your perfect stay</p>
                            </div>
                            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
                                {[
                                    { name: "Amelia Rivera", title: "General Manager" },
                                    { name: "Jay Malhotra", title: "Executive Chef" },
                                    { name: "Sara Tan", title: "Front Office Manager" },
                                ].map((person, i) => (
                                    <div
                                        key={i}
                                        className="bg-white p-6 rounded-xl text-center shadow-md hover:shadow-lg transition"
                                    >
                                        <div className="w-24 h-24 mx-auto mb-4 bg-gray-300 rounded-full" />
                                        <h4 className="font-semibold">{person.name}</h4>
                                        <p className="text-sm text-gray-500">{person.title}</p>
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
