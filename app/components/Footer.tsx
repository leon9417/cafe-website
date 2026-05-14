export default function Footer() {
  return (
    <footer className="py-10 px-6 text-center font-sans text-sm" style={{ background: "#1a0f05", color: "#6b4c30" }}>
      <p className="text-[#fdf6ec] text-xl font-bold mb-2">Brewed &amp; Co.</p>
      <p className="mb-4">42 Roast Street, Fitzroy · Melbourne VIC 3065</p>
      <div className="flex justify-center gap-6 mb-6 text-[#c9a87c]">
        {["Instagram", "Facebook", "Twitter"].map((s) => (
          <a key={s} href="#" className="hover:text-[#d4872a] transition-colors">{s}</a>
        ))}
      </div>
      <p className="text-[#4e3520]">© {new Date().getFullYear()} Brewed &amp; Co. All rights reserved.</p>
    </footer>
  );
}
