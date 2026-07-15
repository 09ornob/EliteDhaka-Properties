import { Link } from "react-router-dom";

const MILESTONES = [
  { year: "1999", title: "Foundation", desc: "EliteDhaka Properties founded with a vision to redefine luxury real estate in Bangladesh." },
  { year: "2005", title: "First Iconic Project", desc: "Completed the landmark Gulshan Twin Towers, setting new architectural standards in Dhaka." },
  { year: "2012", title: "Commercial Expansion", desc: "Entered the commercial real estate sector with a portfolio of Grade-A office spaces in Motijheel." },
  { year: "2018", title: "Heritage Portfolio", desc: "Launched the Heritage Restoration Division, preserving Old Dhaka's architectural legacy." },
  { year: "2024", title: "Purbachal Leadership", desc: "Became the largest developer in Purbachal New City with 12 completed residential projects." },
];

const VALUES = [
  { icon: "workspace_premium", title: "Uncompromising Quality", desc: "Every material selected, every detail crafted to standards that outlast trends." },
  { icon: "diversity_3", title: "Client Partnership", desc: "We don't sell properties. We build long-term relationships grounded in trust and transparency." },
  { icon: "eco", title: "Sustainable Legacy", desc: "Green building practices and sustainable design are embedded in every project we undertake." },
  { icon: "gavel", title: "Absolute Integrity", desc: "Clear documentation, fair dealings, and zero compromise on regulatory compliance." },
];

export default function About() {
  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-[#0d141d]">
      {/* Hero */}
      <section
        className="relative h-[70vh] flex items-center justify-center overflow-hidden"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <span className="text-[#f2ca50] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">Est. 1999</span>
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-6">
            Crafting Excellence in Bangladeshi Real Estate
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Redefining luxury living and commercial sophistication across the skyline of Dhaka for over two decades.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-8 max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
                alt="EliteDhaka Heritage"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-[#f2ca50] p-8 rounded-lg shadow-xl hidden md:block">
              <span className="block font-playfair text-5xl font-bold text-[#3c2f00]">25+</span>
              <span className="text-[#3c2f00] text-xs uppercase tracking-widest font-semibold">Years of Legacy</span>
            </div>
          </div>
          <div>
            <span className="text-[#f2ca50] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">Our Heritage</span>
            <h2 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white mb-8">
              A Legacy Built on Concrete Promises and Architectural Vision
            </h2>
            <div className="space-y-5 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                Founded in 1999, EliteDhaka Properties began with a singular vision: to elevate the standard of urban living in Bangladesh. What started as a boutique development firm has evolved into a powerhouse of architectural innovation and structural integrity.
              </p>
              <p>
                We don't just build structures; we curate lifestyles. Our 500+ completed projects across Dhaka stand as testaments to an unwavering commitment to craftsmanship, where imported Italian marble meets cutting-edge smart home technology.
              </p>
              <p>
                Today, we represent a ৳120 crore portfolio of the finest residential and commercial properties in Bangladesh — each one a statement of what's possible when passion meets precision.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 mt-10">
              {[{ v: "500+", l: "Projects Delivered" }, { v: "৳120Cr+", l: "Portfolio Value" }, { v: "98%", l: "Client Satisfaction" }, { v: "50+", l: "Industry Awards" }].map(({ v, l }) => (
                <div key={l}>
                  <div className="font-playfair text-3xl font-bold text-gray-900 dark:text-[#f2ca50]">{v}</div>
                  <div className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50 dark:bg-[#19202a] px-8">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#f2ca50] text-xs font-semibold uppercase tracking-[0.3em] mb-3 block">Our Journey</span>
            <h2 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white">Milestones That Define Us</h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-700 hidden md:block" />
            <div className="space-y-12">
              {MILESTONES.map((m, i) => (
                <div key={m.year} className={`flex flex-col md:flex-row gap-8 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                  <div className={`flex-1 ${i % 2 === 1 ? "md:text-left" : "md:text-right"}`}>
                    <div className="font-playfair text-xl font-bold text-gray-900 dark:text-white mb-1">{m.title}</div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                  <div className="relative z-10 w-16 h-16 rounded-full bg-[#f2ca50] flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="font-playfair text-sm font-bold text-[#3c2f00]">{m.year.slice(2)}</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-[#f2ca50] font-playfair text-3xl font-bold">{m.year}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-8 max-w-[1280px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#f2ca50] text-xs font-semibold uppercase tracking-[0.3em] mb-3 block">What We Stand For</span>
          <h2 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white">Our Core Values</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUES.map(({ icon, title, desc }) => (
            <div key={title} className="border border-gray-100 dark:border-gray-800 p-8 rounded-lg hover:shadow-lg transition-shadow">
              <span className="material-symbols-outlined text-4xl text-[#f2ca50] block mb-4">{icon}</span>
              <h3 className="font-playfair text-xl font-bold text-gray-900 dark:text-white mb-3">{title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0d1c32] dark:bg-[#080f18] text-center px-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-playfair text-4xl font-bold text-white mb-6">Ready to Write Your Legacy?</h2>
          <p className="text-white/70 mb-10 leading-relaxed">
            Connect with our team of experts to explore how EliteDhaka Properties can help you find your perfect property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/properties"
              className="px-10 py-4 bg-[#f2ca50] text-[#3c2f00] font-bold text-sm uppercase tracking-wider hover:bg-[#e9c349] transition-all"
            >
              View Properties
            </Link>
            <Link
              to="/contact"
              className="px-10 py-4 border border-white/30 text-white font-bold text-sm uppercase tracking-wider hover:bg-white/10 transition-all"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
