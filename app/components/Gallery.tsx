"use client";

import { motion } from "motion/react";

const photos = [
  { label: "Our Espresso Bar", emoji: "☕", bg: "linear-gradient(135deg, #4e3520, #8b6340)" },
  { label: "Fresh Pastries Daily", emoji: "🥐", bg: "linear-gradient(135deg, #c9a87c, #d4872a)" },
  { label: "The Morning Rush", emoji: "🌅", bg: "linear-gradient(135deg, #321f10, #6b4c30)" },
  { label: "Single Origin Beans", emoji: "🫘", bg: "linear-gradient(135deg, #6b4c30, #c9a87c)" },
  { label: "Our Cosy Corner", emoji: "🪑", bg: "linear-gradient(135deg, #8b6340, #d4872a)" },
  { label: "The Garden Terrace", emoji: "🌿", bg: "linear-gradient(135deg, #4e3520, #321f10)" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 bg-[#faf5ef]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-[#b38a56] tracking-[0.3em] uppercase text-xs mb-3 font-sans">A glimpse inside</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#321f10]">Gallery</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              className={`relative rounded-2xl overflow-hidden cursor-pointer ${i === 0 ? "row-span-2 md:row-span-1" : ""}`}
              style={{ background: photo.bg }}
            >
              <div className="aspect-square flex flex-col items-center justify-center p-6 group">
                <span className="text-5xl md:text-6xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {photo.emoji}
                </span>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 flex items-end p-4"
                  style={{ background: "linear-gradient(to top, rgba(26,15,5,0.8) 0%, transparent 60%)" }}
                >
                  <span className="text-[#fdf6ec] font-semibold font-sans text-sm">{photo.label}</span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
