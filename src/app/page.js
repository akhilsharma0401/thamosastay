// import Image from "next/image";


// export default function Home() {
//   return (
//     <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
//       <h1 className="text-[#083775] text-5xl font-bold">Thamosa Stays</h1>
//       <Image
//         src="/Image/ChatGPT Image Jul 29, 2025, 06_45_32 PM.png"
//         alt="Thamosa Stays Logo"
//         width={200}
//         height={200}
//         className="rounded-full shadow-lg"
//       />
//       <p className="text-gray-700 text-lg">
//         Welcome to Thamosa Stays!
//       </p>
//       <footer className="text-gray-500 text-sm">
//         © 2025 Thamosa Stays. All rights reserved.
//       </footer>
//     </div>
//   );
// }







"use client";
import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Loader from "./components/Loader";
import MapSection from "./components/MapSection";
import Rooms from "./components/Rooms";
import Story from "./components/Story";


export default function Home() {
  const [loading, setLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 2000); 
    return () => clearTimeout(timeout);
  }, []);
  return (
    <>
     {isLoading && <Loader onFinish={() => setIsLoading(false)} />}
   
        <main className="font-sans">
          <Header />
          <Hero />
          <Rooms />
          <Story />
          <MapSection />
          <Footer />
        </main>
     
    </>


    //  <>
    //   {isLoading && <Loader onFinish={() => setIsLoading(false)} />}

    //   <main className={`transition-all duration-1000 ${isLoading ? "opacity-0" : "animate-fadeIn"}`}>
    //     <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
    //       <h1 className="text-4xl md:text-6xl font-bold text-darkGreen mb-4">Welcome to The Francis House</h1>
    //       <p className="text-lg text-gray-600 max-w-2xl">
    //         Where timeless elegance meets modern comfort. Discover a luxury experience in the heart of Napa Valley.
    //       </p>
    //     </section>
    //   </main>
    // </>

  );
}

