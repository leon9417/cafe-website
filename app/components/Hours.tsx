"use client";

import { motion } from "motion/react";

const hours = [
  { day: "Monday", time: "7:00 AM – 6:00 PM" },
  { day: "Tuesday", time: "7:00 AM – 6:00 PM" },
  { day: "Wednesday", time: "7:00 AM – 6:00 PM" },
  { day: "Thursday", time: "7:00 AM – 8:00 PM" },
  { day: "Friday", time: "7:00 AM – 8:00 PM" },
  { day: "Saturday", time: "8:00 AM – 8:00 PM" },
  { day: "Sunday", time: "8:00 AM – 5:00 PM" },
];

const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

export default function Hours() {
  return (
    <section id="hours" className="py-24 px-6" style={{ background: "#321f10" }}>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Hours */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#b38a56] tracking-[0.3em] uppercase text-xs mb-3 font-sans">When to find us</p>
          <h2 className="text-4xl font-bold text-[#fdf6ec] mb-8">Opening Hours</h2>
          <div className="space-y-3">
            {hours.map(({ day, time }) => (
              <div
                key={day}
                className={`flex justify-between items-center py-3 border-b font-sans text-sm ${
                  day === today
                    ? "border-[#d4872a]"
                    : "border-[#4e3520]"
                }`}
              >
                <span className={day === today ? "font-bold" : "font-normal"} style={{ color: day === today ? "#d4872a" : "#dfc9a8" }}>
                  {day} {day === today && <span className="text-xs ml-2 bg-[#d4872a] text-[#1a0f05] px-2 py-0.5 rounded-full">Today</span>}
                </span>
                <span className="text-[#c9a87c]">{time}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-[#b38a56] tracking-[0.3em] uppercase text-xs mb-3 font-sans">Where to find us</p>
          <h2 className="text-4xl font-bold text-[#fdf6ec] mb-8">Location</h2>

          {/* Map placeholder */}
          <div
            className="rounded-2xl w-full aspect-video flex items-center justify-center mb-6"
            style={{ background: "linear-gradient(135deg, #4e3520, #8b6340)" }}
          >
            <div className="text-center">
              <span className="text-5xl">📍</span>
              <p className="text-[#dfc9a8] font-sans text-sm mt-2">42 Roast Street, Melbourne VIC</p>
            </div>
          </div>

          <div className="space-y-4 font-sans text-sm text-[#dfc9a8]">
            <div className="flex gap-4 items-start">
              <span className="text-xl">📍</span>
              <div>
                <p className="font-semibold text-[#fdf6ec]">Address</p>
                <p>42 Roast Street, Fitzroy</p>
                <p>Melbourne VIC 3065, Australia</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-xl">🚇</span>
              <div>
                <p className="font-semibold text-[#fdf6ec]">Getting Here</p>
                <p>5 min walk from Fitzroy Station</p>
                <p>Tram 86 — stop 22</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-xl">🅿️</span>
              <div>
                <p className="font-semibold text-[#fdf6ec]">Parking</p>
                <p>Free 2-hour street parking on Roast St</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
