"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const categories = ["All", "Coffee", "Food", "Pastries"];

const items = [
  { category: "Coffee", name: "Signature Espresso", desc: "Double shot with hints of dark chocolate and cherry", price: "$4.50" },
  { category: "Coffee", name: "Honey Oat Latte", desc: "Espresso, oat milk, and our house honey syrup", price: "$6.00" },
  { category: "Coffee", name: "Cold Brew Float", desc: "18-hour cold brew topped with vanilla bean cream", price: "$6.50" },
  { category: "Coffee", name: "Matcha Latte", desc: "Ceremonial grade matcha with steamed whole milk", price: "$5.50" },
  { category: "Food", name: "Avocado Toast", desc: "Sourdough, smashed avo, poached egg, chili flakes", price: "$12.00" },
  { category: "Food", name: "Smoked Salmon Bagel", desc: "Cream cheese, capers, red onion, dill", price: "$14.00" },
  { category: "Food", name: "Grain Bowl", desc: "Farro, roasted veg, tahini dressing, soft egg", price: "$13.50" },
  { category: "Food", name: "Grilled Cheese", desc: "Aged cheddar and gruyere on thick-cut sourdough", price: "$11.00" },
  { category: "Pastries", name: "Almond Croissant", desc: "Twice-baked with frangipane and toasted almonds", price: "$5.00" },
  { category: "Pastries", name: "Brown Butter Muffin", desc: "Blueberry and lemon zest, baked fresh daily", price: "$4.00" },
  { category: "Pastries", name: "Cardamom Roll", desc: "Soft dough, cardamom sugar, vanilla glaze", price: "$4.50" },
  { category: "Pastries", name: "Chocolate Tart", desc: "Dark chocolate ganache in a buttery shell", price: "$6.00" },
];

export default function Menu() {
  const [active, setActive] = useState("All");

  const filtered = items.filter((i) => active === "All" || i.category === active);

  return (
    <section id="menu" className="py-24 px-6 bg-[#faf5ef]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-[#b38a56] tracking-[0.3em] uppercase text-xs mb-3 font-sans">What we offer</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#321f10]">Our Menu</h2>
        </motion.div>

        {/* Category tabs */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-2 rounded-full text-sm font-sans tracking-wide transition-all ${
                active === cat
                  ? "text-[#fdf6ec] shadow-md"
                  : "bg-[#f0e6d3] text-[#6b4c30] hover:bg-[#dfc9a8]"
              }`}
              style={active === cat ? { background: "#8b6340" } : {}}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#f0e6d3] hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-sans tracking-widest uppercase text-[#b38a56]">{item.category}</span>
                  <span className="text-[#d4872a] font-bold font-sans">{item.price}</span>
                </div>
                <h3 className="text-lg font-bold text-[#321f10] mb-1">{item.name}</h3>
                <p className="text-sm text-[#6b4c30] font-sans leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
