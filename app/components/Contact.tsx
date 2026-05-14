"use client";

import { useState } from "react";
import { motion } from "motion/react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="py-24 px-6 bg-[#faf5ef]">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-[#b38a56] tracking-[0.3em] uppercase text-xs mb-3 font-sans">Get in touch</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#321f10] mb-4">Say Hello</h2>
          <p className="text-[#6b4c30] font-sans">
            For reservations, catering enquiries, or just to say hi — we&apos;d love to hear from you.
          </p>
        </motion.div>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <span className="text-6xl">☕</span>
            <h3 className="text-2xl font-bold text-[#321f10] mt-4 mb-2">Message received!</h3>
            <p className="text-[#6b4c30] font-sans">We&apos;ll get back to you within 24 hours. See you soon!</p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {[
              { id: "name", label: "Your Name", type: "text", placeholder: "Maria Chen" },
              { id: "email", label: "Email Address", type: "email", placeholder: "maria@example.com" },
            ].map(({ id, label, type, placeholder }) => (
              <div key={id}>
                <label htmlFor={id} className="block text-sm font-semibold text-[#321f10] mb-2 font-sans">
                  {label}
                </label>
                <input
                  id={id}
                  type={type}
                  placeholder={placeholder}
                  required
                  value={form[id as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [id]: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#dfc9a8] bg-white text-[#321f10] font-sans text-sm focus:outline-none focus:ring-2 focus:border-transparent transition"
                  style={{ "--tw-ring-color": "#d4872a" } as React.CSSProperties}
                />
              </div>
            ))}

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-[#321f10] mb-2 font-sans">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell us what's on your mind..."
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[#dfc9a8] bg-white text-[#321f10] font-sans text-sm focus:outline-none focus:ring-2 focus:border-transparent transition resize-none"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-xl text-[#fdf6ec] font-semibold font-sans tracking-wide text-sm"
              style={{ background: "#8b6340" }}
            >
              Send Message
            </motion.button>

            <div className="pt-4 grid grid-cols-2 gap-4 text-sm font-sans text-[#6b4c30]">
              <div>
                <p className="font-semibold text-[#321f10] mb-1">Phone</p>
                <p>+61 3 9000 0042</p>
              </div>
              <div>
                <p className="font-semibold text-[#321f10] mb-1">Email</p>
                <p>hello@brewedandco.com.au</p>
              </div>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}
