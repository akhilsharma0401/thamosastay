import { useState } from "react";
import { Button } from "@mui/material";
import BookingDialog from "./Booking";

export default function MapSection() {
  const [open, setOpen] = useState(false);
  return (
    <section className="bg-[#B6986C]">
      {/* Heading Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between">
        <h3 className="text-5xl font-normal font-serif text-white leading-snug">
          Where you <br />
          <span className="italic font-normal">can find us</span>
        </h3>
        <button className="px-6 py-3 bg-white text-darkGreen font-medium rounded-full shadow-md hover:shadow-lg hover:bg-white transition duration-300 flex items-center gap-2" onClick={() => setOpen(true)}>
          Book a Room
          <span className="text-lg">→</span>
        </button>
       <BookingDialog
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={(payload) => console.log("Booking:", payload)}
      />
      </div>

      {/* Map Image */}
      <div className="relative w-full h-96">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3142.174384283445!2d-122.579!3d38.578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDM0JzQwLjgiTiAxMjLCsDM0JzQ0LjQiVw!5e0!3m2!1sen!2sus!4v1696761737375!5m2!1sen!2sus"
          className="w-full h-full border-0"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
}
