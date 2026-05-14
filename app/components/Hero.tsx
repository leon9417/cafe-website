"use client";

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #1a0f05 0%, #4e3520 40%, #8b6340 70%, #c9a87c 100%)",
        }}
      />

      {/* Decorative circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #d4872a, transparent)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #fdf6ec, transparent)" }} />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-[#c9a87c] tracking-[0.3em] uppercase text-sm mb-4 font-sans"
        >
          Artisan Cafe &amp; Roastery
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-5xl md:text-7xl font-bold text-[#fdf6ec] leading-tight mb-6"
        >
          Every Cup Tells
          <br />
          <span style={{ color: "#d4872a" }}>a Story</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="text-[#dfc9a8] text-lg md:text-xl mb-10 font-sans leading-relaxed"
        >
          Handcrafted coffee, fresh pastries, and warm moments — right in the heart of the city.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#menu"
            className="px-8 py-3 rounded-full text-[#1a0f05] font-semibold font-sans tracking-wide transition-transform hover:scale-105"
            style={{ background: "#d4872a" }}
          >
            View Menu
          </a>
          <a
            href="#story"
            className="px-8 py-3 rounded-full border border-[#dfc9a8] text-[#fdf6ec] font-semibold font-sans tracking-wide transition-transform hover:scale-105"
          >
            Our Story
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#c9a87c] text-xs tracking-widest uppercase font-sans">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-0.5 h-8 bg-[#c9a87c] rounded-full"
        />
      </motion.div>
    </section>
  );
}
