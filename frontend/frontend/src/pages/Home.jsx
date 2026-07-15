import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PROPERTIES, AGENTS } from "../data";

const STATS = [
  { value: "25+", label: "Years of Legacy" },
  { value: "500+", label: "Properties Sold" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "৳120Cr+", label: "Portfolio Value" },
];

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState({ location: "", type: "", budget: "" });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (search.location) params.set("area", search.location);
    if (search.type) params.set("type", search.type);
    navigate(`/properties?${params.toString()}`);
  };

  const featured = PROPERTIES.slice(0, 3);
  const featuredAgent = AGENTS[0];

  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen min-h-[700px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 pt-20">
          <span className="text-[#f2ca50] text-xs font-semibold uppercase tracking-[0.3em] mb-6 block">
            Bangladesh's Premier Luxury Real Estate
          </span>
          <h1 className="font-playfair text-5xl md:text-7xl text-white font-bold leading-tight mb-6 max-w-5xl">
            A Legacy of Architectural Excellence
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Discover Dhaka's most prestigious residences and commercial spaces, where heritage meets modern luxury.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 px-10 py-4 bg-[#f2ca50] text-[#3c2f00] font-semibold text-sm uppercase tracking-wider hover:bg-[#e9c349] transition-all rounded-sm"
            >
              Explore Listings
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-10 py-4 border border-white/40 text-white font-semibold text-sm uppercase tracking-wider hover:bg-white/10 transition-all rounded-sm"
            >
              Our Story
            </Link>
          </div>
        </div>
        <a
          href="#search"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined text-4xl animate-bounce">keyboard_arrow_down</span>
        </a>
      </section>

      {/* Search Widget */}
      <section id="search" className="relative -mt-16 z-20 px-4 max-w-[1280px] mx-auto">
        <div className="bg-white dark:bg-[#19202a] p-8 shadow-2xl rounded-lg border border-gray-100 dark:border-gray-800 grid grid-cols-1 md:grid-cols-5 gap-6 items-end">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Location</label>
            <select
              value={search.location}
              onChange={(e) => setSearch({ ...search, location: e.target.value })}
              className="w-full border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white rounded-lg p-3 focus:ring-1 focus:ring-[#f2ca50] focus:border-[#f2ca50] outline-none text-sm"
            >
              <option value="">Any Location</option>
              <option>Gulshan</option>
              <option>Banani</option>
              <option>Dhanmondi</option>
              <option>Purbachal</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Property Type</label>
            <select
              value={search.type}
              onChange={(e) => setSearch({ ...search, type: e.target.value })}
              className="w-full border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white rounded-lg p-3 focus:ring-1 focus:ring-[#f2ca50] outline-none text-sm"
            >
              <option value="">Any Type</option>
              <option>Apartment</option>
              <option>Commercial</option>
              <option>Penthouse</option>
              <option>Villa</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Budget Range</label>
            <select
              value={search.budget}
              onChange={(e) => setSearch({ ...search, budget: e.target.value })}
              className="w-full border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white rounded-lg p-3 focus:ring-1 focus:ring-[#f2ca50] outline-none text-sm"
            >
              <option value="">Any Budget</option>
              <option>BDT 2Cr – 5Cr</option>
              <option>BDT 5Cr – 10Cr</option>
              <option>BDT 10Cr – 25Cr</option>
              <option>BDT 25Cr+</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">Min. Area (sqft)</label>
            <input
              type="text"
              placeholder="e.g. 2000"
              className="w-full border border-gray-200 dark:border-gray-700 dark:bg-[#242a34] dark:text-white rounded-lg p-3 focus:ring-1 focus:ring-[#f2ca50] outline-none text-sm"
            />
          </div>
          <button
            onClick={handleSearch}
            className="w-full py-3.5 bg-gray-900 dark:bg-[#f2ca50] text-white dark:text-[#3c2f00] font-semibold text-sm uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all"
          >
            <span className="material-symbols-outlined text-base">search</span> Search
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-8 max-w-[1280px] mx-auto mt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 dark:text-[#f2ca50] mb-2">{value}</div>
              <div className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 font-semibold">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 px-8 max-w-[1280px] mx-auto" id="featured">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-[#f2ca50] text-xs font-semibold uppercase tracking-[0.3em] mb-3 block">Curated Excellence</span>
            <h2 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white">Featured Properties</h2>
          </div>
          <Link
            to="/properties"
            className="hidden md:flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            View All <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((p) => (
            <Link to={`/properties/${p.id}`} key={p.id} className="group block">
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-[4/3]">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-[#f2ca50] text-[#3c2f00] px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm">
                  {p.badge}
                </div>
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/70 text-gray-900 dark:text-white px-3 py-1 text-xs font-bold rounded-sm">
                  {p.status}
                </div>
              </div>
              <div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-playfair text-xl font-bold text-gray-900 dark:text-white group-hover:text-[#f2ca50] transition-colors">
                    {p.title}
                  </h3>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-3 flex items-center gap-1">
                  <span className="material-symbols-outlined text-base">location_on</span> {p.location}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {p.beds > 0 && (
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-base">bed</span> {p.beds} Beds
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">bathtub</span> {p.baths} Baths
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">square_foot</span> {p.area.toLocaleString()} sqft
                  </span>
                </div>
                <div className="font-playfair text-2xl font-bold text-gray-900 dark:text-[#f2ca50]">{p.price}</div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12 md:hidden">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 px-8 py-3 border border-gray-900 dark:border-white text-gray-900 dark:text-white text-sm font-semibold uppercase tracking-wider hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-all"
          >
            View All Properties
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50 dark:bg-[#19202a]">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="text-center mb-16">
            <span className="text-[#f2ca50] text-xs font-semibold uppercase tracking-[0.3em] mb-3 block">Our Distinction</span>
            <h2 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white">Why EliteDhaka?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: "verified",
                title: "Curated Exclusivity",
                desc: "Every listing in our portfolio undergoes rigorous vetting. We represent only properties that meet our uncompromising standards of quality and investment potential.",
              },
              {
                icon: "handshake",
                title: "White-Glove Service",
                desc: "From first enquiry to final handover, our dedicated consultants provide bespoke advisory that ensures a seamless transaction tailored to your vision.",
              },
              {
                icon: "trending_up",
                title: "Investment Expertise",
                desc: "With 25+ years of Dhaka market intelligence, our analysts identify properties positioned for exceptional long-term capital appreciation.",
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="w-16 h-16 bg-[#f2ca50]/10 dark:bg-[#f2ca50]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-3xl text-[#f2ca50]">{icon}</span>
                </div>
                <h3 className="font-playfair text-xl font-bold text-gray-900 dark:text-white mb-3">{title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Agent CTA */}
      <section className="py-20 px-8 max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/3] rounded-lg overflow-hidden">
            <img
              src={featuredAgent.image}
              alt={featuredAgent.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-[#f2ca50] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">Meet Our Team</span>
            <h2 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Expert Guidance from Dhaka's Finest
            </h2>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
              Our consultants are masters of Dhaka's high-stakes property market. {featuredAgent.name}, our Principal Partner, has personally overseen{" "}
              {featuredAgent.deals}+ luxury transactions with {featuredAgent.years} years of market expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/agents"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 dark:bg-[#f2ca50] text-white dark:text-[#3c2f00] text-sm font-semibold uppercase tracking-wider hover:opacity-90 transition-all"
              >
                Meet All Agents
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-semibold uppercase tracking-wider hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
              >
                Request Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="relative py-32 px-8 text-center overflow-hidden"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-[#0d1c32]/90" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            Begin Your Legacy Today
          </h2>
          <p className="text-white/70 text-lg mb-10 leading-relaxed">
            Schedule a private consultation with our senior advisors and discover properties that match your ambition.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-12 py-4 bg-[#f2ca50] text-[#3c2f00] font-bold text-sm uppercase tracking-wider hover:bg-[#e9c349] transition-all"
          >
            Request a Private Viewing
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
