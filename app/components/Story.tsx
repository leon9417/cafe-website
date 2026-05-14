"use client";

import { motion } from "motion/react";

export default function Story() {
  return (
    <section id="story" className="py-24 px-6" style={{ background: "#1a0f05" }}>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Image placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div
            className="w-full aspect-square rounded-3xl"
            style={{
              background: "linear-gradient(135deg, #4e3520 0%, #8b6340 50%, #c9a87c 100%)",
            }}
          />
          <div
            className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl border-4"
            style={{
              background: "linear-gradient(135deg, #d4872a, #8b6340)",
              borderColor: "#1a0f05",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-8xl">☕</span>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[#b38a56] tracking-[0.3em] uppercase text-xs mb-4 font-sans">Who we are</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#fdf6ec] mb-6 leading-tight">
            A Passion Brewed
            <br />
            <span style={{ color: "#d4872a" }}>Since 2012</span>
          </h2>
          <p className="text-[#dfc9a8] font-sans leading-relaxed mb-5">
            Brewed &amp; Co. started in a tiny 200 sq ft space with a single espresso machine and a dream. Our founder, Maria Chen, wanted to create a place that felt like a second home — where the coffee is exceptional and the welcome is warm.
          </p>
          <p className="text-[#dfc9a8] font-sans leading-relaxed mb-5">
            We source our beans directly from small farms in Ethiopia, Colombia, and Guatemala, working with farmers who share our values of quality and sustainability. Every bag is roasted in-house, in small batches, just days before it reaches your cup.
          </p>
          <p className="text-[#dfc9a8] font-sans leading-relaxed">
            Today, Brewed &amp; Co. is more than a cafe — it's a community. A place where neighbours become friends over flat whites and where every barista knows your name.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6">
            {[
              { stat: "12+", label: "Years serving" },
              { stat: "6", label: "Origin farms" },
              { stat: "200+", label: "Daily regulars" },
            ].map(({ stat, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-bold mb-1" style={{ color: "#d4872a" }}>{stat}</div>
                <div className="text-xs text-[#c9a87c] uppercase tracking-widest font-sans">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
