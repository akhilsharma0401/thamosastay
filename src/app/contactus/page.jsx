"use client";
import { useState, useEffect } from "react";
import Loader from "../components/Loader";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ContactUs() {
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

                    <main className="w-full">
                        {/* Hero Section */}
                        <div className="relative h-[300px] md:h-[450px] w-full">
                            <img
                                src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=80"
                                alt="Elegant Hotel Lobby"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white text-center px-4">
                                <p className="text-sm tracking-widest uppercase">For Guest Inquiries & Bookings</p>
                                <h1 className="text-4xl md:text-5xl font-serif italic font-light mt-2">
                                    Contact Us
                                </h1>
                            </div>
                        </div>

                        {/* Contact Info */}
                        <section className="bg-[#FAF9F7] px-6 md:px-20 py-20">
                            {/* Heading */}
                            <div className="text-center mb-12">
                                <h2 className="text-4xl font-serif text-gray-800 mb-2">We’re Here to Help</h2>
                                <p className="text-gray-500 max-w-xl mx-auto text-sm">
                                    Reach out to us with questions, bookings, or feedback. We’ll respond as soon as possible.
                                </p>
                            </div>

                            {/* Content Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

                                {/* Info Section */}
                                <div className="flex flex-col space-y-6">
                                    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 ">
                                        <h4 className="text-md font-semibold mb-3 uppercase text-gray-700 tracking-wide flex items-center gap-2">
                                            ⏰ <span>Hours</span>
                                        </h4>
                                        <p className="text-sm text-gray-700 mb-1">Mon – Sat: <span className="font-medium">9:00 AM – 6:00 PM</span></p>
                                        <p className="text-sm text-gray-500 italic">Closed on Sundays & Holidays</p>
                                    </div>


                                    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
                                        <h4 className="text-md font-semibold mb-3 uppercase text-gray-700 tracking-wide flex items-center gap-2">
                                            📞 <span>Call Us</span>
                                        </h4>
                                        <a
                                            href="tel:+919999999999"
                                            className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors duration-200"
                                        >
                                            +91-8600-210629
                                        </a>
                                    </div>


                                    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
                                        <h4 className="text-md font-semibold mb-3 uppercase text-gray-700 tracking-wide flex items-center gap-2">
                                            ✉️ <span>Email</span>
                                        </h4>
                                        <a
                                            href="thamosastays@gmail.com"
                                            className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors duration-200 break-all"
                                        >
                                            thamosastays@gmail.com
                                        </a>
                                    </div>

                                </div>

                                {/* Contact Form */}
                                <div className="bg-white p-8 rounded-xl shadow-md w-full">
                                    <form className="grid grid-cols-1 gap-6">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <input
                                                type="text"
                                                placeholder="Your Name"
                                                className="w-full border border-gray-300 px-4 py-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                                                required
                                            />
                                            <input
                                                type="email"
                                                placeholder="Your Email"
                                                className="w-full border border-gray-300 px-4 py-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                                                required
                                            />
                                        </div>
                                        <input
                                            type="tel"
                                            placeholder="Phone Number"
                                            className="w-full border border-gray-300 px-4 py-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                                        />
                                        <textarea
                                            placeholder="Your Message"
                                            rows="5"
                                            className="w-full border border-gray-300 px-4 py-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                                            required
                                        ></textarea>
                                        <button
                                            type="submit"
                                            className="w-full bg-[#B6986C] text-white py-3 rounded-md text-sm font-semibold hover:bg-green-900 transition-all"
                                        >
                                            Send Message
                                        </button>
                                    </form>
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
